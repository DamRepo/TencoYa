import { ShieldCheck } from "lucide-react";

// Disclosure de afiliado con su propio espacio visual (Fase B del rediseño
// UI) — antes era un párrafo suelto dentro del footer. Mismo tratamiento
// que un bloque de "cómo funciona": ícono + texto corto, sin relleno legal
// genérico.
export default function BloqueConfianza() {
  return (
    <div className="max-w-3xl mx-auto mb-8 flex items-start gap-3 rounded-xl border border-borde bg-card/60 px-5 py-4">
      <ShieldCheck className="size-5 shrink-0 text-acento mt-0.5" strokeWidth={1.75} aria-hidden="true" />
      <p className="text-sm text-texto-secundario leading-relaxed">
        Somos afiliados de Mercado Libre: si comprás a través de nuestros enlaces, ganamos una
        comisión sin costo extra para vos. Eso no cambia qué te recomendamos — los precios y el
        historial que mostramos son datos reales, no pauta.
      </p>
    </div>
  );
}
