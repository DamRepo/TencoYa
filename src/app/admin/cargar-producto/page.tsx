"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CATEGORIAS_INFO } from "@/lib/categorias";

// Duplica a propósito la traducción kebab-case de src/lib/productos.ts (no
// se importa desde ahí: ese módulo trae Prisma/pg, que no puede entrar al
// bundle de un componente cliente). Mismo vocabulario chico y estable en
// ambos lados — ver el comentario de Producto.subcategoria en
// prisma/schema.prisma.
const SUBCATEGORIAS_PC = [
  { valor: "procesador", etiqueta: "Procesador" },
  { valor: "placa-de-video", etiqueta: "Placa de video" },
  { valor: "ram", etiqueta: "Memoria RAM" },
  { valor: "almacenamiento", etiqueta: "Almacenamiento" },
  { valor: "motherboard", etiqueta: "Motherboard" },
  { valor: "fuente", etiqueta: "Fuente" },
] as const;

const CATEGORIA_CON_SUBCATEGORIA = "pc-y-componentes";

type EstadoCarga = "idle" | "enviando" | "exito" | "error";

type ProductoCreado = {
  titulo: string;
  precio: number;
  moneda: string;
  imagenPortada: string;
  categoria: string;
  mlItemId: string | null;
};

function formatearPrecio(precio: number, moneda: string): string {
  try {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: moneda,
      maximumFractionDigits: 0,
    }).format(precio);
  } catch {
    return `${moneda} ${precio}`;
  }
}

export default function PaginaCargarProducto() {
  const router = useRouter();
  const [urlAfiliado, setUrlAfiliado] = useState("");
  const [catalogProductId, setCatalogProductId] = useState("");
  const [mlItemId, setMlItemId] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS_INFO[0].slug);
  const [subcategoria, setSubcategoria] = useState(SUBCATEGORIAS_PC[0].valor as string);
  const [estado, setEstado] = useState<EstadoCarga>("idle");
  const [error, setError] = useState("");
  const [productoCreado, setProductoCreado] = useState<ProductoCreado | null>(null);

  async function manejarEnvio(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEstado("enviando");
    setError("");
    setProductoCreado(null);

    try {
      const respuesta = await fetch("/api/admin/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          urlAfiliado,
          catalogProductId,
          mlItemId,
          categoria,
          subcategoria: categoria === CATEGORIA_CON_SUBCATEGORIA ? subcategoria : undefined,
        }),
      });

      const datos = await respuesta.json().catch(() => null);

      if (!respuesta.ok) {
        setError(datos?.error ?? "No se pudo cargar el producto. Probá de nuevo.");
        setEstado("error");
        return;
      }

      setProductoCreado(datos as ProductoCreado);
      setEstado("exito");
      setUrlAfiliado("");
      setCatalogProductId("");
      setMlItemId("");
    } catch {
      setError("No se pudo contactar al servidor. Probá de nuevo.");
      setEstado("error");
    }
  }

  async function cerrarSesion() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-fondo px-4 py-12">
      <div className="max-w-lg mx-auto flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-texto mb-1">Cargar producto</h1>
            <p className="text-sm text-texto-secundario">
              Pegá el link de afiliado, el ID de catálogo y el item_id de Mercado Libre — el resto
              se completa solo.
            </p>
          </div>
          <button
            onClick={cerrarSesion}
            className="text-xs text-texto-secundario hover:text-cian transition-colors flex-shrink-0 mt-1"
          >
            Cerrar sesión
          </button>
        </div>

        <form
          onSubmit={manejarEnvio}
          className="bg-card border border-borde rounded-2xl p-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="url-afiliado" className="text-sm font-medium text-texto-secundario">
              Link de afiliado
            </label>
            <input
              id="url-afiliado"
              type="url"
              required
              value={urlAfiliado}
              onChange={(evento) => setUrlAfiliado(evento.target.value)}
              placeholder="https://meli.la/XXXXXXX"
              className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul placeholder:text-texto-secundario"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="catalog-product-id" className="text-sm font-medium text-texto-secundario">
              ID de catálogo
            </label>
            <input
              id="catalog-product-id"
              type="text"
              required
              value={catalogProductId}
              onChange={(evento) => setCatalogProductId(evento.target.value)}
              placeholder="MLA22826188"
              className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul placeholder:text-texto-secundario font-mono"
            />
            <p className="text-xs text-texto-secundario">
              El número que aparece en la URL de la ficha, con formato /p/MLA... Solo funciona
              para productos que Mercado Libre matcheó a un catálogo — si la ficha no tiene esa
              URL, este flujo no sirve, hay que cargarlo a mano.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="ml-item-id" className="text-sm font-medium text-texto-secundario">
              Item ID de Mercado Libre
            </label>
            <input
              id="ml-item-id"
              type="text"
              required
              value={mlItemId}
              onChange={(evento) => setMlItemId(evento.target.value)}
              placeholder="MLA1424712885"
              className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul placeholder:text-texto-secundario font-mono"
            />
            <p className="text-xs text-texto-secundario">
              El número de &ldquo;Publicación #...&rdquo; en la ficha del producto, con MLA
              adelante. Si hay &ldquo;Otras opciones de compra&rdquo;, entrá y elegí el mismo
              vendedor del link de afiliado antes de copiarlo — esto identifica exactamente esa
              oferta dentro del catálogo.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="categoria" className="text-sm font-medium text-texto-secundario">
              Categoría
            </label>
            <select
              id="categoria"
              value={categoria}
              onChange={(evento) => setCategoria(evento.target.value)}
              className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul"
            >
              {CATEGORIAS_INFO.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          {categoria === CATEGORIA_CON_SUBCATEGORIA && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="subcategoria" className="text-sm font-medium text-texto-secundario">
                Tipo de componente
              </label>
              <select
                id="subcategoria"
                value={subcategoria}
                onChange={(evento) => setSubcategoria(evento.target.value)}
                className="bg-fondo-secundario border border-borde rounded-lg px-4 py-2.5 text-sm text-texto outline-none focus:border-azul"
              >
                {SUBCATEGORIAS_PC.map((opcion) => (
                  <option key={opcion.valor} value={opcion.valor}>
                    {opcion.etiqueta}
                  </option>
                ))}
              </select>
              <p className="text-xs text-texto-secundario">
                Necesario para que Armado por Perfil / Actualizá tu PC puedan encontrar este
                producto como recomendación de ese tipo de componente.
              </p>
            </div>
          )}

          {error && (
            <p className="text-sm text-error bg-error/10 px-3 py-2 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={estado === "enviando"}
            className="bg-azul text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-cian hover:text-fondo transition-colors disabled:opacity-60"
          >
            {estado === "enviando" ? "Cargando..." : "Cargar producto"}
          </button>
        </form>

        {estado === "exito" && productoCreado && (
          <div className="bg-card border border-exito/40 rounded-2xl p-5 flex gap-4 items-center">
            <div className="relative w-20 h-20 bg-fondo-secundario rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={productoCreado.imagenPortada}
                alt={productoCreado.titulo}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-exito mb-1">✓ Producto cargado</p>
              <p className="text-sm font-semibold text-texto leading-snug">
                {productoCreado.titulo}
              </p>
              <p className="text-sm text-texto-secundario tabular-nums">
                {formatearPrecio(productoCreado.precio, productoCreado.moneda)}
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
