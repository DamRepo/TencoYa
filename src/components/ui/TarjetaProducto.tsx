import Image from "next/image";
import Link from "next/link";
import { ImageOff, Star } from "lucide-react";
import type { HistorialPrecio } from "@/generated/prisma/client";
import { calcularEstadoPrecio } from "@/lib/score";
import BadgeVeredictoPrecio from "@/components/ui/BadgeVeredictoPrecio";
import PorcentajeAnimado from "@/components/ui/PorcentajeAnimado";

// Estructura de card — sección 24 de CLAUDE.md: imagen, estado de precio,
// nombre, score, precio + variación, y un único CTA que vende el click
// hacia el análisis (no hacia Mercado Libre directo — eso vive en
// /producto/[id]). Sin especificaciones: la card no debe saturarse.
interface TarjetaProductoProps {
  id: string;
  titulo: string;
  precio: number;
  precioAnterior?: number | null;
  score?: number | null;
  variacionPrecio: number;
  estaEnOferta: boolean;
  imagen?: string;
  historialPrecios?: HistorialPrecio[];
}

function formatearPrecio(precio: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(precio);
}

export default function TarjetaProducto({
  id,
  titulo,
  precio,
  precioAnterior,
  score,
  variacionPrecio,
  estaEnOferta,
  imagen,
  historialPrecios,
}: TarjetaProductoProps) {
  const bajoDePrecio = variacionPrecio < 0;
  const colorVariacion = bajoDePrecio ? "text-exito" : "text-error";
  const flechaVariacion = bajoDePrecio ? "↓" : "↑";

  const estadoPrecio = historialPrecios ? calcularEstadoPrecio(precio, historialPrecios) : null;

  return (
    <Link
      href={`/producto/${id}`}
      className="group bg-card border border-borde rounded-2xl p-4 flex flex-col gap-3 hover-glow-acento"
    >
      <div className="relative w-full h-40 bg-fondo-secundario rounded-xl overflow-hidden">
        {imagen ? (
          <Image
            src={imagen}
            alt={titulo}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageOff className="size-8 text-texto-secundario" strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}
      </div>

      <BadgeVeredictoPrecio estado={estadoPrecio?.estado ?? null} />

      <h3 className="text-sm font-semibold text-texto leading-snug line-clamp-2">{titulo}</h3>

      <span className="w-fit inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-acento/10 text-acento">
        {score != null ? (
          <>
            <Star className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
            <span className="font-mono bg-gradient-to-r from-acento to-violeta bg-clip-text text-transparent">
              {score}
            </span>
          </>
        ) : (
          "Sin puntaje"
        )}
      </span>

      <div className="flex flex-col gap-0.5">
        {precioAnterior != null && (
          <span className="text-xs text-texto-secundario line-through font-mono">
            {formatearPrecio(precioAnterior)}
          </span>
        )}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xl font-bold text-texto font-mono">{formatearPrecio(precio)}</span>
          {estaEnOferta && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-exito/10 text-exito">
              OFERTA
            </span>
          )}
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold ${colorVariacion}`}>
          <span>{flechaVariacion}</span>
          <PorcentajeAnimado valorObjetivo={Math.abs(variacionPrecio)} />
          <span>vs precio habitual</span>
        </div>
      </div>

      <span className="mt-auto w-full text-center bg-fondo-secundario text-acento text-sm font-semibold py-2.5 rounded-lg group-hover:bg-acento group-hover:text-fondo transition-colors">
        Ver análisis
      </span>
    </Link>
  );
}
