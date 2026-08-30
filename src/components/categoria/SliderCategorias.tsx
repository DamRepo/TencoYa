"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Slider de categorías de la home. Scroll nativo + CSS scroll-snap en vez de
// una librería de carousel: el caso (10 cards, sin autoplay ni loop) se cubre
// entero con eso, y el swipe táctil con momentum sale gratis del scroll del
// navegador. Solo el drag con mouse necesita JS, porque overflow-x-auto no lo
// soporta nativamente.
//
// Recibe datos planos y no CategoriaInfo: ese tipo incluye `icono`, que es un
// componente (función) y no se puede serializar de un Server Component a uno
// de cliente.
export type TarjetaCategoria = {
  slug: string;
  nombre: string;
  imagen: string;
  cantidad: number;
};

/** Umbral en px a partir del cual un movimiento del mouse cuenta como
 *  arrastre y no como click — evita navegar al soltar tras deslizar. */
const UMBRAL_ARRASTRE = 8;

export default function SliderCategorias({ categorias }: { categorias: TarjetaCategoria[] }) {
  const pista = useRef<HTMLDivElement>(null);
  const [puedeIzquierda, setPuedeIzquierda] = useState(false);
  const [puedeDerecha, setPuedeDerecha] = useState(false);

  // Estado del arrastre con mouse. En refs y no en useState: cambia en cada
  // pointermove y no debe disparar re-render.
  const arrastrando = useRef(false);
  const xInicial = useRef(0);
  const scrollInicial = useRef(0);
  const huboArrastre = useRef(false);

  const actualizarFlechas = useCallback(() => {
    const nodo = pista.current;
    if (!nodo) return;
    const maximo = nodo.scrollWidth - nodo.clientWidth;
    setPuedeIzquierda(nodo.scrollLeft > 1);
    setPuedeDerecha(nodo.scrollLeft < maximo - 1);
  }, []);

  useEffect(() => {
    actualizarFlechas();
    // El ancho disponible cambia con el viewport y eso cambia si todavía
    // queda algo para scrollear.
    window.addEventListener("resize", actualizarFlechas);
    return () => window.removeEventListener("resize", actualizarFlechas);
  }, [actualizarFlechas]);

  function desplazar(direccion: -1 | 1) {
    const nodo = pista.current;
    if (!nodo) return;
    const prefiereMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    nodo.scrollBy({
      left: direccion * nodo.clientWidth,
      behavior: prefiereMenosMovimiento ? "auto" : "smooth",
    });
  }

  function alPresionar(evento: React.PointerEvent<HTMLDivElement>) {
    // El táctil ya scrollea solo (con momentum); interceptarlo lo empeora.
    if (evento.pointerType !== "mouse") return;
    const nodo = pista.current;
    if (!nodo) return;
    arrastrando.current = true;
    huboArrastre.current = false;
    xInicial.current = evento.clientX;
    scrollInicial.current = nodo.scrollLeft;
  }

  function alMover(evento: React.PointerEvent<HTMLDivElement>) {
    if (!arrastrando.current) return;
    const nodo = pista.current;
    if (!nodo) return;
    const desplazamiento = evento.clientX - xInicial.current;
    if (Math.abs(desplazamiento) > UMBRAL_ARRASTRE) huboArrastre.current = true;
    nodo.scrollLeft = scrollInicial.current - desplazamiento;
  }

  function alSoltar() {
    arrastrando.current = false;
  }

  // Si el gesto fue un arrastre, cancela el click del <Link> que quedó debajo
  // del cursor. Va en la fase de captura para llegar antes que el link.
  function alClickCapturado(evento: React.MouseEvent<HTMLDivElement>) {
    if (!huboArrastre.current) return;
    evento.preventDefault();
    evento.stopPropagation();
    huboArrastre.current = false;
  }

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2 max-md:hidden">
        <BotonFlecha
          direccion="izquierda"
          habilitado={puedeIzquierda}
          onClick={() => desplazar(-1)}
        />
        <BotonFlecha direccion="derecha" habilitado={puedeDerecha} onClick={() => desplazar(1)} />
      </div>

      <div
        ref={pista}
        onScroll={actualizarFlechas}
        onPointerDown={alPresionar}
        onPointerMove={alMover}
        onPointerUp={alSoltar}
        onPointerLeave={alSoltar}
        onClickCapture={alClickCapturado}
        aria-label="Categorías"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categorias.map((categoria) => (
          <Link
            key={categoria.slug}
            href={`/categorias/${categoria.slug}`}
            draggable={false}
            className="group relative shrink-0 snap-start aspect-[4/3] basis-[65%] sm:basis-[42%] md:basis-[30%] lg:basis-[calc((100%-4rem)/5)] rounded-xl overflow-hidden bg-card border border-borde hover-glow-acento"
          >
            <Image
              src={categoria.imagen}
              alt=""
              fill
              draggable={false}
              sizes="(max-width: 640px) 65vw, (max-width: 768px) 42vw, (max-width: 1024px) 30vw, 20vw"
              className="object-contain p-5 pb-14 transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-fondo via-fondo/85 to-transparent">
              <span className="block text-sm font-semibold text-texto group-hover:text-acento transition-colors">
                {categoria.nombre}
              </span>
              <span className="block text-xs text-texto-secundario">
                <span className="font-mono">{categoria.cantidad}</span> productos
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function BotonFlecha({
  direccion,
  habilitado,
  onClick,
}: {
  direccion: "izquierda" | "derecha";
  habilitado: boolean;
  onClick: () => void;
}) {
  const Icono = direccion === "izquierda" ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!habilitado}
      aria-label={direccion === "izquierda" ? "Ver categorías anteriores" : "Ver más categorías"}
      className="grid place-items-center size-9 rounded-full bg-card border border-borde text-texto transition-colors hover:border-acento/60 hover:text-acento disabled:opacity-35 disabled:pointer-events-none"
    >
      <Icono className="size-4" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}
