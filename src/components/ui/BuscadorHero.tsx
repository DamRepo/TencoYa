"use client";

import { useEffect, useState } from "react";

// Solo visual por ahora: no hay backend de búsqueda todavía (P0 de
// CLAUDE.md lo lista aparte). El submit no navega a ningún lado.
const PLACEHOLDERS = [
  "¿Qué celular compro con $500.000?",
  "Notebook para estudiar",
  "Auriculares inalámbricos",
  "PC gamer por $1.000.000",
  "Repetidor Wi-Fi",
  "Cámara de seguridad",
];

export default function BuscadorHero() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((i) => (i + 1) % PLACEHOLDERS.length);
    }, 3200);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <form
      onSubmit={(evento) => evento.preventDefault()}
      className="flex items-center max-w-xl mx-auto bg-card rounded-full px-5 py-3 shadow-lg gap-3 border border-borde"
    >
      <svg
        className="w-5 h-5 flex-shrink-0 text-texto-secundario"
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
        placeholder={PLACEHOLDERS[indice]}
        aria-label="¿Qué estás buscando?"
        className="flex-1 text-base bg-transparent text-texto outline-none placeholder:text-texto-secundario transition-colors"
      />
      <button className="bg-azul text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-cian hover:text-fondo transition-colors flex-shrink-0">
        Buscar
      </button>
    </form>
  );
}
