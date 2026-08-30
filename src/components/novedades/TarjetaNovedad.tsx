import Image from "next/image";
import { Newspaper } from "lucide-react";
import type { Novedad } from "@/lib/novedades";
import { formatearFecha } from "@/lib/utils";

export default function TarjetaNovedad({ novedad }: { novedad: Novedad }) {
  return (
    <article className="bg-white rounded-xl border border-[#E5E7EB] p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-shadow">
      <div className="relative w-full sm:w-44 h-36 sm:h-auto sm:self-stretch bg-[#F7F9FC] rounded-lg overflow-hidden flex-shrink-0">
        {novedad.imagen ? (
          <Image
            src={novedad.imagen}
            alt={novedad.titulo}
            fill
            sizes="(max-width: 640px) 100vw, 176px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center min-h-24">
            <Newspaper className="size-10 text-[#6B7280]" strokeWidth={1.5} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <time dateTime={novedad.fecha} className="text-xs font-semibold uppercase tracking-wide text-[#1A56DB]">
          {formatearFecha(novedad.fecha)}
        </time>
        <h2 className="text-lg font-bold text-[#1E3A5F] leading-snug">{novedad.titulo}</h2>
        <p className="text-sm text-[#6B7280] leading-relaxed">{novedad.resumen}</p>
      </div>
    </article>
  );
}
