// Datos de "Elegí tu Celular" (Fase D de la expansión de taxonomía) — mismo
// patrón de datos que src/lib/perfilesDeUso.ts (perfil de uso → franja de
// presupuesto → recomendación), adaptado a un solo producto por franja en
// vez de un build de varios componentes.
//
// Reusa PRODUCTO_PENDIENTE/URL_AFILIADO_PENDIENTE de perfilesDeUso.ts: es
// el mismo placeholder, no un mecanismo nuevo. No hay wiring a la base
// todavía — no existe un campo (subcategoria u otro) para filtrar
// celulares por perfil, y decidir eso es una decisión de schema aparte que
// esta fase no pide resolver.

import { PRODUCTO_PENDIENTE, URL_AFILIADO_PENDIENTE } from "@/lib/perfilesDeUso";

export type FranjaPresupuesto = {
  id: string;
  nombre: string;
  /** Rango de precio en ARS, en texto — no hay datos reales para graficar todavía. */
  rango: string;
  veredicto: string;
  criterioRecomendado: string;
  producto: string;
  urlAfiliado: string;
  justificacion: string;
};

export type PerfilCelular = {
  id: string;
  nombre: string;
  descripcionCorta: string;
  franjas: FranjaPresupuesto[];
};

function franjaPendiente(
  id: string,
  nombre: string,
  rango: string,
  veredicto: string,
  criterioRecomendado: string,
  justificacion: string
): FranjaPresupuesto {
  return {
    id,
    nombre,
    rango,
    veredicto,
    criterioRecomendado,
    producto: PRODUCTO_PENDIENTE,
    urlAfiliado: URL_AFILIADO_PENDIENTE,
    justificacion,
  };
}

export const PERFILES_CELULAR: PerfilCelular[] = [
  {
    id: "uso-basico",
    nombre: "Uso básico",
    descripcionCorta: "Llamadas, WhatsApp y redes sociales sin pretensiones.",
    franjas: [
      franjaPendiente(
        "economico",
        "Económico",
        "Hasta $150.000",
        "Cubre lo esencial sin trabarse.",
        "Batería de al menos 5.000mAh y Android en su versión más reciente disponible en ese precio.",
        "En este rango el diferencial no es la potencia: es que no se sienta lento con el uso diario y que la batería aguante el día completo sin cargar dos veces."
      ),
      franjaPendiente(
        "comodo",
        "Cómodo",
        "$150.000 – $300.000",
        "Margen para multitarea liviana y mejor cámara.",
        "Al menos 4GB de RAM y una cámara principal decente para fotos cotidianas.",
        "El salto frente al económico es margen: más RAM evita que WhatsApp, redes y la cámara convivan mal, y una cámara algo mejor cubre fotos familiares sin frustrar."
      ),
    ],
  },
  {
    id: "gama-media",
    nombre: "Gama media",
    descripcionCorta: "Uso diario exigente: redes, fotos y algo de multitarea.",
    franjas: [
      franjaPendiente(
        "equilibrado",
        "Equilibrado",
        "$250.000 – $500.000",
        "Rinde bien todo el día sin gama alta.",
        "Procesador de gama media reciente, 6-8GB de RAM y pantalla con buena tasa de refresco.",
        "Es el punto donde la mayoría de las apps y juegos livianos andan fluidos sin pagar el sobreprecio de la gama alta."
      ),
      franjaPendiente(
        "alto",
        "Alto",
        "$500.000 – $800.000",
        "Cómodo para años, no solo para hoy.",
        "8GB+ de RAM, cámara con buen desempeño en poca luz y batería de carga rápida.",
        "Pagás margen: el equipo sigue siendo cómodo dentro de dos o tres años, no solo el primer día."
      ),
    ],
  },
  {
    id: "camara",
    nombre: "Cámara y fotografía",
    descripcionCorta: "Si la cámara es tu prioridad, sin resignar el resto del equipo.",
    franjas: [
      franjaPendiente(
        "media",
        "Buena cámara",
        "$400.000 – $700.000",
        "Fotos consistentes en distintas condiciones de luz.",
        "Sensor principal de buena resolución con estabilización óptica y buen procesamiento computacional.",
        "La estabilización y el procesamiento de imagen importan más que el número de megapíxeles: son los que evitan fotos movidas o con ruido en interiores."
      ),
      franjaPendiente(
        "alta",
        "Cámara avanzada",
        "Más de $700.000",
        "Zoom óptico y video en alta calidad.",
        "Múltiples lentes (angular, teleobjetivo) y grabación de video estabilizada en alta resolución.",
        "Acá el diferencial es versatilidad: zoom óptico real en vez de solo digital, y un modo video que no se ve casero."
      ),
    ],
  },
  {
    id: "gaming-movil",
    nombre: "Gaming móvil",
    descripcionCorta: "Jugar sin caídas de framerate ni el celular recalentando.",
    franjas: [
      franjaPendiente(
        "media",
        "Gama media gamer",
        "$450.000 – $800.000",
        "Framerate estable en la mayoría de los juegos actuales.",
        "Procesador con buen desempeño gráfico sostenido y pantalla de alta tasa de refresco (120Hz o más).",
        "En juegos, el procesador gráfico y una buena disipación de calor rinden más que la cámara o el diseño — priorizamos eso antes que el resto de la ficha técnica."
      ),
      franjaPendiente(
        "alta",
        "Gaming sin concesiones",
        "Más de $800.000",
        "Todo al máximo, sin caídas de framerate.",
        "Chip tope de gama, sistema de disipación dedicado y batería grande para sesiones largas.",
        "Acá se paga rendimiento sostenido: que el framerate no caiga después de 20 minutos de juego por sobrecalentamiento."
      ),
    ],
  },
  {
    id: "adultos-mayores",
    nombre: "Adultos mayores",
    descripcionCorta: "Simple de usar, con buena batería y sin funciones innecesarias.",
    franjas: [
      franjaPendiente(
        "basico",
        "Simple",
        "Hasta $200.000",
        "Fácil de usar desde el primer día.",
        "Pantalla grande, tipografía e íconos ajustables, y batería que dure sin cargar seguido.",
        "Priorizamos la curva de aprendizaje sobre la potencia: pantalla grande y menús simples evitan la frustración inicial, más que cualquier especificación técnica."
      ),
      franjaPendiente(
        "comodo",
        "Cómodo",
        "$200.000 – $350.000",
        "Igual de simple, con más margen y mejor batería.",
        "Batería de mayor capacidad y almacenamiento suficiente para fotos y apps de videollamada sin quedarse sin espacio.",
        "Mismo criterio de simplicidad que el básico, pero con más batería y almacenamiento para no tener que estar liberando espacio o cargando seguido."
      ),
    ],
  },
];

export function obtenerPerfilCelular(id: string): PerfilCelular | undefined {
  return PERFILES_CELULAR.find((perfil) => perfil.id === id);
}
