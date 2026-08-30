import { CATEGORIAS_INFO } from "@/lib/categorias";
import BloqueConfianza from "@/components/layout/BloqueConfianza";

export default function PiePagina() {
  return (
    <footer className="bg-fondo-secundario border-t border-borde text-texto-secundario py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-0.5 mb-3">
              <span className="text-xl font-extrabold text-texto">Tecno</span>
              <span className="text-xl font-extrabold text-cian">Ya</span>
            </div>
            <p className="text-sm max-w-xs">
              Somos afiliados de Mercado Libre Argentina. Comparamos precios para que compres
              mejor.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-texto">
              Herramientas
            </h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="/armado-por-perfil" className="hover:text-cian transition-colors">
                Armá tu PC
              </a>
              <a href="/actualizar-pc" className="hover:text-cian transition-colors">
                Actualizá tu PC
              </a>
              <a href="/elegi-tu-celular" className="hover:text-cian transition-colors">
                Elegí tu celular
              </a>
              <a href="/novedades" className="hover:text-cian transition-colors">
                Novedades
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-texto">
              Categorías
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {CATEGORIAS_INFO.map((cat) => (
                <a
                  key={cat.slug}
                  href={`/categorias/${cat.slug}`}
                  className="hover:text-cian transition-colors"
                >
                  {cat.nombre}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-borde mt-8 pt-6 text-xs">
          <BloqueConfianza />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
            <span>© 2026 TecnoYa. Todos los derechos reservados.</span>
            <a href="/terminos" className="underline hover:text-texto transition-colors">
              Términos y condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
