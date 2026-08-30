import Image from "next/image";
import Encabezado from "@/components/layout/Encabezado";
import PiePagina from "@/components/layout/PiePagina";
import TarjetaProducto from "@/components/ui/TarjetaProducto";
import CalendarioOfertas from "@/components/ui/CalendarioOfertas";
import FormularioAlerta from "@/components/ui/FormularioAlerta";
import BuscadorHero from "@/components/ui/BuscadorHero";
import HudProductosTrackeados from "@/components/ui/HudProductosTrackeados";
import SliderCategorias from "@/components/categoria/SliderCategorias";
import { CATEGORIAS_INFO } from "@/lib/categorias";
import { obtenerProductos, contarProductosPorCategoria } from "@/lib/productos";

// Sección 4 de CLAUDE.md. "Comprar tecnología" apunta a #categorias (no hay
// página de listado general de productos todavía) y "Comparar productos"
// apunta a /comparar, que hoy solo dice "Próximamente" — el comparador es
// una feature de negocio fuera de este prompt.
const ACCIONES = [
  {
    imagen: "/comprar_tecnologia.png",
    titulo: "Comprar tecnología",
    descripcion: "Encontrá productos según tu presupuesto y necesidades.",
    cta: "Explorar productos",
    href: "/#categorias",
    destacada: true,
  },
  {
    imagen: "/comparar.png",
    titulo: "Comparar productos",
    descripcion: "¿Dudás entre dos modelos? Comparalos lado a lado.",
    cta: "Comparar",
    href: "/comparar",
    destacada: false,
  },
  {
    imagen: "/armar_pc.png",
    titulo: "Armá tu PC",
    descripcion: "Decinos para qué la querés usar y cuánto querés gastar. Te recomendamos una configuración.",
    cta: "Armar mi PC",
    href: "/armado-por-perfil",
    destacada: false,
  },
  {
    imagen: "/actualizar_pc.png",
    titulo: "Actualizá tu PC",
    descripcion: "Contanos qué tenés y descubrí qué conviene cambiar primero sin gastar de más.",
    cta: "Ver actualización",
    href: "/actualizar-pc",
    destacada: false,
  },
  {
    imagen: "/elegi_celular.png",
    titulo: "Elegí tu celular",
    descripcion: "Contanos para qué lo vas a usar y tu presupuesto. Te decimos qué buscar.",
    cta: "Elegí tu celular",
    href: "/elegi-tu-celular",
    destacada: false,
  },
] as const;

export default async function Inicio() {
  const [productos, conteoPorCategoria] = await Promise.all([
    obtenerProductos(),
    contarProductosPorCategoria(),
  ]);

  const mejoresOfertas = [...productos]
    .sort((a, b) => a.variacionPrecio - b.variacionPrecio)
    .slice(0, 4);

  const actualizadoMasReciente =
    productos.length > 0
      ? new Date(Math.max(...productos.map((p) => p.actualizadoEn.getTime())))
      : null;

  return (
    <>
      <Encabezado />

      <main className="flex-1">
        {/* ── Hero (sección 3) ── */}
        <section className="relative overflow-hidden py-24 px-4">
          <Image
            src="/banner.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-fondo/80" />
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-texto mb-5 leading-tight text-balance">
              Elegí mejor. <span className="text-cian">Comprá inteligente.</span>
            </h1>
            <p className="text-lg text-texto-secundario mb-10 max-w-2xl mx-auto text-balance">
              Encontrá la tecnología que realmente necesitás. Comparamos productos, precios y
              rendimiento para ayudarte a decidir qué comprar.
            </p>
            <BuscadorHero />

            {actualizadoMasReciente && (
              <div className="mt-6 flex justify-center">
                <HudProductosTrackeados
                  cantidad={productos.length}
                  actualizadoEn={actualizadoMasReciente}
                />
              </div>
            )}
          </div>
        </section>

        {/* ── ¿Qué querés hacer? (sección 4) ── */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-texto mb-8">¿Qué querés hacer?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {ACCIONES.map((accion) => (
                <a
                  key={accion.titulo}
                  href={accion.href}
                  className={
                    accion.destacada
                      ? "flex flex-col rounded-2xl overflow-hidden bg-card-elevada border border-acento/40 glow-acento transition-transform hover:-translate-y-0.5"
                      : "flex flex-col rounded-2xl overflow-hidden bg-card border border-borde hover:border-azul/60 hover:bg-card-elevada transition-colors"
                  }
                >
                  <div className="relative w-full h-40">
                    <Image
                      src={accion.imagen}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-6">
                    <h3 className="text-lg font-bold text-texto">{accion.titulo}</h3>
                    <p className="text-sm text-texto-secundario">{accion.descripcion}</p>
                    <span
                      className={
                        accion.destacada
                          ? "text-sm font-semibold mt-auto bg-gradient-to-r from-acento to-violeta bg-clip-text text-transparent"
                          : "text-sm font-semibold text-cian mt-auto"
                      }
                    >
                      {accion.cta}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mejores Ofertas ── */}
        <section id="ofertas" className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-8 flex-wrap">
              <h2 className="text-2xl font-bold text-texto">Mejores ofertas del día</h2>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-exito/10 text-exito">
                Actualizado hoy
              </span>
            </div>

            {mejoresOfertas.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {mejoresOfertas.map((producto) => (
                  <TarjetaProducto key={producto.id} {...producto} />
                ))}
              </div>
            ) : (
              <p className="text-texto-secundario">Todavía no hay productos cargados.</p>
            )}
          </div>
        </section>

        {/* ── Categorías ── */}
        <section id="categorias" className="bg-fondo-secundario py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-texto mb-8">Categorías</h2>
            <SliderCategorias
              categorias={CATEGORIAS_INFO.map((cat) => ({
                slug: cat.slug,
                nombre: cat.nombre,
                imagen: cat.imagen,
                cantidad: conteoPorCategoria[cat.slug] ?? 0,
              }))}
            />
          </div>
        </section>

        {/* ── Calendario de Ofertas ── */}
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-texto mb-8">
              ¿Cuándo comprar para pagar menos?
            </h2>
            <CalendarioOfertas />
          </div>
        </section>

        {/* ── Banner Alerta de Precio ── */}
        <section id="alertas" className="fondo-tecnologico py-16 px-4">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-texto mb-2">
              ¿Querés que te avisemos cuando baje el precio?
            </h2>
            <p className="mb-8 text-texto-secundario">
              Activá alertas de precio y comprá en el momento justo.
            </p>
            <FormularioAlerta />
          </div>
        </section>
      </main>

      <PiePagina />
    </>
  );
}
