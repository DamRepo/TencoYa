import Link from "next/link";

export default function Encabezado() {
  return (
    <header className="sticky top-0 z-50 bg-fondo-secundario/90 backdrop-blur-md border-b border-borde">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-0.5 flex-shrink-0">
            <span className="text-2xl font-extrabold text-texto">Tecno</span>
            <span className="text-2xl font-extrabold text-cian">Ya</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5">
            <Link
              href="/armado-por-perfil"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Armá tu PC
            </Link>
            <Link
              href="/actualizar-pc"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Actualizá tu PC
            </Link>
            <Link
              href="/elegi-tu-celular"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Elegí tu celular
            </Link>
            <Link
              href="/novedades"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Novedades
            </Link>
            <Link
              href="/#ofertas"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Ofertas
            </Link>
            <Link
              href="/#categorias"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Categorías
            </Link>
            <Link
              href="/#alertas"
              className="text-texto-secundario hover:text-cian font-medium text-sm transition-colors"
            >
              Alertas
            </Link>
          </nav>

          <div className="hidden lg:flex items-center bg-card rounded-full px-4 py-2 gap-2 w-72 border border-borde">
            <svg
              className="w-4 h-4 text-texto-secundario flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="¿Qué estás buscando?"
              className="bg-transparent text-sm text-texto outline-none w-full placeholder:text-texto-secundario"
            />
          </div>

          <button className="md:hidden p-2 text-texto-secundario" aria-label="Abrir menú">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
