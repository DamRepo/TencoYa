import prisma from "@/lib/db";
import { obtenerAccessTokenValido } from "@/lib/mercadolibre/token";
import { recalcularScoreProducto } from "@/lib/scoreRecalculo";
import { CATEGORIAS_INFO } from "@/lib/categorias";
import { esSubcategoriaValida } from "@/lib/productos";

// GET /items/{item_id} directo da 403 access_denied para publicaciones que
// no son propias, con un token de scope completo (read/write/offline_access
// + varios admin/marketplace) — probado en vivo el 2026-08-29 contra dos
// publicaciones reales de dos vendedores distintos. Parece una restricción
// de la app (no revisada/aprobada para producción por Mercado Libre) más
// que del scope u OAuth en sí.
//
// GET /products/{catalog_product_id} y GET /products/{catalog_product_id}/items
// SÍ funcionan igual con datos de terceros. Por eso el flujo pide el ID de
// catálogo (de la URL /p/MLA...) además del item_id: el primero da
// título/imagen, el segundo se usa para encontrar, dentro de la lista de
// ofertas del catálogo, la fila que corresponde al vendedor exacto del link
// de afiliado (precio, seller_id, category_id).
//
// Limitación real: esto solo funciona para productos que Mercado Libre
// matcheó a un producto de catálogo (tienen URL /p/MLA...). Una publicación
// sin catálogo no tiene forma de auto-completarse hoy — hay que cargarla
// a mano con el POST /api/productos viejo.

type CuerpoCarga = {
  urlAfiliado: string;
  catalogProductId: string;
  mlItemId: string;
  categoria: string;
  subcategoria?: string;
};

function validarCuerpo(cuerpo: unknown): cuerpo is CuerpoCarga {
  if (typeof cuerpo !== "object" || cuerpo === null) return false;
  const datos = cuerpo as Record<string, unknown>;
  return (
    typeof datos.urlAfiliado === "string" &&
    datos.urlAfiliado.trim() !== "" &&
    typeof datos.catalogProductId === "string" &&
    /^MLA\d+$/.test(datos.catalogProductId.trim().toUpperCase()) &&
    typeof datos.mlItemId === "string" &&
    /^MLA\d+$/.test(datos.mlItemId.trim().toUpperCase()) &&
    typeof datos.categoria === "string" &&
    CATEGORIAS_INFO.some((cat) => cat.slug === datos.categoria) &&
    esSubcategoriaValida(datos.categoria, datos.subcategoria)
  );
}

type ProductoCatalogo = {
  id: string;
  name: string;
  pictures: { url: string; secure_url?: string }[];
};

function esProductoCatalogoValido(datos: unknown): datos is ProductoCatalogo {
  if (typeof datos !== "object" || datos === null) return false;
  const d = datos as Record<string, unknown>;
  return typeof d.id === "string" && typeof d.name === "string" && Array.isArray(d.pictures);
}

type OfertaCatalogo = {
  item_id: string;
  seller_id: number;
  price: number;
  category_id: string;
  currency_id: string;
};

function esOfertaValida(datos: unknown): datos is OfertaCatalogo {
  if (typeof datos !== "object" || datos === null) return false;
  const d = datos as Record<string, unknown>;
  return (
    typeof d.item_id === "string" &&
    typeof d.seller_id === "number" &&
    typeof d.price === "number" &&
    Number.isFinite(d.price) &&
    typeof d.category_id === "string" &&
    typeof d.currency_id === "string"
  );
}

export async function POST(request: Request) {
  const cuerpo = await request.json().catch(() => null);

  if (!validarCuerpo(cuerpo)) {
    return Response.json(
      {
        error:
          "Faltan datos o tienen formato inválido: urlAfiliado, catalogProductId y mlItemId (ambos tipo MLA...), " +
          "y categoria (una de las categorías del sitio). subcategoria es opcional y solo válida junto a " +
          "categoria=\"pc-y-componentes\".",
      },
      { status: 400 }
    );
  }

  const mlItemId = cuerpo.mlItemId.trim().toUpperCase();
  const catalogProductId = cuerpo.catalogProductId.trim().toUpperCase();

  const existente = await prisma.producto.findUnique({ where: { mlItemId } });
  if (existente) {
    return Response.json(
      {
        error: `Ese item_id ya está cargado: "${existente.titulo}".`,
        productoExistenteId: existente.id,
      },
      { status: 409 }
    );
  }

  let token: string;
  try {
    token = await obtenerAccessTokenValido();
  } catch {
    return Response.json(
      { error: "No se pudo autenticar contra Mercado Libre. Revisá la conexión OAuth en /api/mercadolibre/conectar." },
      { status: 502 }
    );
  }

  const headers = { Authorization: `Bearer ${token}` };

  let respuestaProducto: Response;
  let respuestaOfertas: Response;
  try {
    [respuestaProducto, respuestaOfertas] = await Promise.all([
      fetch(`https://api.mercadolibre.com/products/${catalogProductId}`, { headers }),
      fetch(`https://api.mercadolibre.com/products/${catalogProductId}/items?limit=100`, {
        headers,
      }),
    ]);
  } catch {
    return Response.json(
      { error: "No se pudo contactar a la API de Mercado Libre. Probá de nuevo en un momento." },
      { status: 502 }
    );
  }

  if (respuestaProducto.status === 404) {
    return Response.json(
      { error: `No existe ningún producto de catálogo con el ID "${catalogProductId}". Revisá el número de la URL /p/...` },
      { status: 404 }
    );
  }

  const datosProducto = await respuestaProducto.json().catch(() => null);

  if (!respuestaProducto.ok || !esProductoCatalogoValido(datosProducto)) {
    return Response.json(
      { error: `Mercado Libre respondió con un error (status ${respuestaProducto.status}) al buscar ese producto de catálogo.` },
      { status: 502 }
    );
  }

  const datosOfertas = await respuestaOfertas.json().catch(() => null);

  if (!respuestaOfertas.ok) {
    return Response.json(
      { error: `Mercado Libre respondió con un error (status ${respuestaOfertas.status}) al buscar las ofertas de ese producto.` },
      { status: 502 }
    );
  }

  const listaOfertas = (datosOfertas as { results?: unknown[] })?.results ?? [];
  const oferta = listaOfertas.find(
    (o) => esOfertaValida(o) && o.item_id === mlItemId
  ) as OfertaCatalogo | undefined;

  if (!oferta) {
    return Response.json(
      {
        error: `El item_id "${mlItemId}" no aparece entre las ofertas del producto de catálogo "${catalogProductId}". Revisá que ambos números correspondan al mismo producto y vendedor.`,
      },
      { status: 422 }
    );
  }

  const primeraImagen = datosProducto.pictures[0];
  if (!primeraImagen || typeof (primeraImagen.secure_url ?? primeraImagen.url) !== "string") {
    return Response.json(
      { error: "Ese producto de catálogo no tiene ninguna imagen — no se puede cargar sin imagen de portada." },
      { status: 422 }
    );
  }

  const producto = await prisma.producto.create({
    data: {
      titulo: datosProducto.name,
      precio: oferta.price,
      moneda: oferta.currency_id,
      urlAfiliado: cuerpo.urlAfiliado.trim(),
      categoria: cuerpo.categoria,
      subcategoria: cuerpo.subcategoria,
      imagenPortada: primeraImagen.secure_url ?? primeraImagen.url,
      mlItemId,
      mlSellerId: String(oferta.seller_id),
      mlCategoryId: oferta.category_id,
    },
  });

  await recalcularScoreProducto(producto.id);
  const productoConScore = await prisma.producto.findUniqueOrThrow({ where: { id: producto.id } });

  return Response.json(productoConScore, { status: 201 });
}
