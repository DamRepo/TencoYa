"use client";

import { useEffect, useRef, useState } from "react";

// Dispara una sola vez cuando el elemento entra en viewport — lo usan
// BadgeVeredictoPrecio (fade+slide) y PorcentajeAnimado (count-up), ninguno
// de los dos debe reanimarse si el usuario vuelve a scrollear sobre él.
export function useEnViewport<T extends Element>(opciones?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo || visible) return;

    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, opciones ?? { threshold: 0.2 });

    observer.observe(nodo);
    return () => observer.disconnect();
  }, [visible, opciones]);

  return { ref, visible };
}
