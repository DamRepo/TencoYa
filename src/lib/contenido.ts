// Registro de guías, comparativas y contenido hiperlocal — sección 17 de
// CLAUDE.md ("Guía → Productos → Comparaciones → Recomendaciones → Mercado
// Libre"). Mismo patrón que CATEGORIAS_INFO en src/lib/categorias.ts:
// contenido de navegación fijo, no datos de producto, por eso vive en
// código y no en la base.
//
// Los `resumen` describen el TEMA de cada página, nunca una recomendación
// ya resuelta — el contenido real (Fase E de esta tarea) todavía no existe.
// No inventar veredictos acá.

export type TipoContenido = "guia" | "comparativa" | "hiperlocal";

export type CategoriaConContenido = "notebooks" | "celulares" | "conectividad";

export type EntradaContenido = {
  slug: string;
  titulo: string;
  resumen: string;
};

const REGISTRO: Record<CategoriaConContenido, Partial<Record<TipoContenido, EntradaContenido[]>>> = {
  notebooks: {
    guia: [
      {
        slug: "notebook-para-estudiar",
        titulo: "Notebook para estudiar",
        resumen:
          "Qué mirar si vas a usar la notebook para cursar, tomar apuntes y hacer trabajos prácticos: batería, peso y rendimiento sin gastar de más.",
      },
      {
        slug: "notebook-para-trabajar",
        titulo: "Notebook para trabajar",
        resumen:
          "Qué priorizar si la notebook es tu herramienta de trabajo diario: multitarea, pantalla y autonomía en oficina o home office.",
      },
      {
        slug: "notebook-para-programar",
        titulo: "Notebook para programar",
        resumen:
          "RAM, procesador y almacenamiento: qué necesita una notebook para compilar, correr contenedores y no frenarte en el día a día.",
      },
      {
        slug: "notebook-para-diseno",
        titulo: "Notebook para diseño",
        resumen:
          "Qué pedirle a una notebook para trabajar con edición de imagen, ilustración o diseño gráfico sin cuellos de botella.",
      },
    ],
    comparativa: [
      {
        slug: "ryzen-5-vs-intel-i5",
        titulo: "Ryzen 5 vs Intel i5",
        resumen:
          "Comparamos las dos familias de procesadores más elegidas en notebooks de gama media para saber cuál conviene según el uso.",
      },
    ],
  },
  celulares: {
    guia: [
      {
        slug: "mejor-celular-calidad-precio",
        titulo: "Mejor celular calidad-precio",
        resumen: "Cómo evaluamos qué celular ofrece más por su precio, más allá de la ficha técnica.",
      },
      {
        slug: "celular-con-mejor-camara",
        titulo: "Celular con mejor cámara",
        resumen:
          "Qué mirar en un celular si la cámara es tu prioridad, sin dejar de lado el resto del equipo.",
      },
      {
        slug: "celular-para-adultos-mayores",
        titulo: "Celular para adultos mayores",
        resumen: "Qué buscar en un celular simple de usar, con buena batería y sin funciones innecesarias.",
      },
    ],
    comparativa: [
      {
        slug: "galaxy-a16-vs-moto-g15",
        titulo: "Galaxy A16 vs Moto G15",
        resumen:
          "Comparamos dos de los celulares gama media más buscados en Argentina para ayudarte a elegir.",
      },
    ],
  },
  conectividad: {
    guia: [
      {
        slug: "mejorar-senal-wifi-casa",
        titulo: "Cómo mejorar la señal de wifi en tu casa",
        resumen:
          "Repetidores, mesh o cambiar de router: qué opción conviene según el tamaño de tu casa y dónde tenés problemas de señal.",
      },
      {
        slug: "router-vs-repetidor-vs-mesh",
        titulo: "Router vs repetidor vs mesh",
        resumen:
          "Las tres formas de resolver wifi débil en toda la casa, explicadas para elegir sin términos técnicos de más.",
      },
      {
        slug: "starlink-argentina",
        titulo: "Starlink en Argentina",
        resumen:
          "Qué es, cuánto cuesta y cuándo conviene Starlink frente a una conexión por cable o fibra en Argentina.",
      },
    ],
    hiperlocal: [
      {
        slug: "starlink-en-chajari",
        titulo: "Starlink en Chajarí",
        resumen: "Cobertura, costo y experiencia de Starlink puntualmente en Chajarí, Entre Ríos.",
      },
    ],
  },
};

export function obtenerEntradasContenido(
  categoria: CategoriaConContenido,
  tipo: TipoContenido
): EntradaContenido[] {
  return REGISTRO[categoria]?.[tipo] ?? [];
}

export function obtenerEntradaContenido(
  categoria: CategoriaConContenido,
  tipo: TipoContenido,
  slug: string
): EntradaContenido | undefined {
  return obtenerEntradasContenido(categoria, tipo).find((entrada) => entrada.slug === slug);
}
