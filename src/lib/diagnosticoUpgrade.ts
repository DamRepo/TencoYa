// Motor de reglas de "¿Pensás actualizar tu PC?": a partir de lo que el
// usuario tiene, identifica el cuello de botella y sugiere 1-2 upgrades
// puntuales. Reglas por umbrales, sin ML: simple de construir y mantener.

import { PRODUCTO_PENDIENTE, URL_AFILIADO_PENDIENTE } from "@/lib/perfilesDeUso";

export type TipoAlmacenamiento = "hdd" | "ssd-sata" | "ssd-nvme";

export const ETIQUETAS_ALMACENAMIENTO: Record<TipoAlmacenamiento, string> = {
  hdd: "Disco rígido (HDD)",
  "ssd-sata": "SSD SATA",
  "ssd-nvme": "SSD NVMe",
};

export type EntradaDiagnostico = {
  cpu: string;
  gpu: string;
  ramGb: number;
  tipoAlmacenamiento: TipoAlmacenamiento;
  capacidadAlmacenamientoGb: number;
  /** Perfil de uso (ids de PERFILES_DE_USO). Opcional. */
  perfilId?: string;
};

export type ComponenteUpgrade = "ram" | "almacenamiento" | "placaDeVideo" | "procesador";

export const ETIQUETAS_UPGRADE: Record<ComponenteUpgrade, string> = {
  ram: "Memoria RAM",
  almacenamiento: "Almacenamiento",
  placaDeVideo: "Placa de video",
  procesador: "Procesador",
};

export type SugerenciaUpgrade = {
  componente: ComponenteUpgrade;
  titulo: string;
  /** Por qué este componente y no otro, en 1-2 oraciones. */
  explicacion: string;
  productoSugerido: string;
  urlAfiliado: string;
};

export type ResultadoDiagnostico = {
  sugerencias: SugerenciaUpgrade[];
  /** Mensaje general cuando el equipo ya está balanceado. */
  mensajeGeneral: string | null;
};

type Gama = "baja" | "media" | "alta" | "desconocida";

/** Candidata interna: sugerencia + prioridad para ordenar. */
type Candidata = SugerenciaUpgrade & { prioridad: number };

const TOKENS_CPU_BAJA = ["celeron", "pentium", "athlon", "i3", "ryzen 3", "fx-", "a6", "a8", "a10"];
const TOKENS_CPU_MEDIA = ["i5", "ryzen 5"];
const TOKENS_CPU_ALTA = ["i7", "i9", "ryzen 7", "ryzen 9", "ultra 7", "ultra 9", "threadripper"];

const TOKENS_GPU_BAJA = [
  "integrada", "integrados", "vega", "uhd", "iris", "gt 7", "gt 1030",
  "1050", "1650", "rx 550", "rx 560", "rx 6400", "mx",
];
const TOKENS_GPU_MEDIA = [
  "1060", "1660", "2060", "3050", "3060", "4060", "5060",
  "rx 570", "rx 580", "rx 590", "5500", "5600", "6600", "7600", "9060", "arc",
];
const TOKENS_GPU_ALTA = [
  "2080", "3070", "3080", "3090", "4070", "4080", "4090",
  "5070", "5080", "5090", "6800", "6900", "6950", "7800", "7900", "9070",
];

function estimarGama(texto: string, bajas: string[], medias: string[], altas: string[]): Gama {
  const normalizado = texto.toLowerCase();
  // El orden importa: los tokens de gama alta se chequean primero para que
  // "i9" no matchee parcialmente reglas más genéricas.
  if (altas.some((token) => normalizado.includes(token))) return "alta";
  if (medias.some((token) => normalizado.includes(token))) return "media";
  if (bajas.some((token) => normalizado.includes(token))) return "baja";
  return "desconocida";
}

export function estimarGamaCpu(cpu: string): Gama {
  return estimarGama(cpu, TOKENS_CPU_BAJA, TOKENS_CPU_MEDIA, TOKENS_CPU_ALTA);
}

export function estimarGamaGpu(gpu: string): Gama {
  if (gpu.trim() === "") return "baja"; // sin GPU dedicada
  return estimarGama(gpu, TOKENS_GPU_BAJA, TOKENS_GPU_MEDIA, TOKENS_GPU_ALTA);
}

function sugerencia(
  componente: ComponenteUpgrade,
  prioridad: number,
  titulo: string,
  explicacion: string
): Candidata {
  return {
    componente,
    prioridad,
    titulo,
    explicacion,
    // TODO: reemplazar con dato real — buscar la mejor oferta y su link de
    // afiliado cuando los productos estén cargados vía POST /api/productos.
    productoSugerido: PRODUCTO_PENDIENTE,
    urlAfiliado: URL_AFILIADO_PENDIENTE,
  };
}

const PERFILES_RAM_EXIGENTE = ["editor-video", "arquitecto", "streamer"];
const PERFILES_GPU_PRIMERO = ["gamer", "streamer", "arquitecto"];

export function diagnosticar(entrada: EntradaDiagnostico): ResultadoDiagnostico {
  const candidatas: Candidata[] = [];
  const perfil = entrada.perfilId ?? "";
  const gamaCpu = estimarGamaCpu(entrada.cpu);
  const gamaGpu = estimarGamaGpu(entrada.gpu);

  // ── RAM ──
  if (entrada.ramGb < 8) {
    candidatas.push(
      sugerencia(
        "ram",
        100,
        "Pasá a 16GB de RAM (2x8 en doble canal)",
        "Con menos de 8GB el sistema vive usando el disco como memoria y todo se siente lento. Es el upgrade más barato con el impacto más grande, antes que tocar cualquier otro componente."
      )
    );
  } else if (entrada.ramGb < 16 && perfil !== "uso-liviano") {
    candidatas.push(
      sugerencia(
        "ram",
        85,
        "Pasá a 32GB de RAM (2x16 en doble canal)",
        "16GB ya quedan justos para multitarea seria: la RAM extra rinde más que un cambio de CPU o GPU porque elimina los microtirones por swapping."
      )
    );
  } else if (entrada.ramGb < 32 && PERFILES_RAM_EXIGENTE.includes(perfil)) {
    candidatas.push(
      sugerencia(
        "ram",
        80,
        "Subí a 32GB de RAM o más",
        "Para tu uso, el cuello de botella no es la GPU: es la RAM. Edición, BIM y streaming con overlays consumen memoria en cantidad, y 32GB es el piso cómodo."
      )
    );
  }

  // ── Almacenamiento ──
  if (entrada.tipoAlmacenamiento === "hdd") {
    candidatas.push(
      sugerencia(
        "almacenamiento",
        perfil === "editor-video" ? 95 : 90,
        "Sumá un SSD NVMe para el sistema",
        "Pasar de disco rígido a SSD es el salto más notorio que existe: arranque en segundos y programas que abren al instante. Ningún cambio de CPU se siente tanto como este."
      )
    );
  } else if (entrada.tipoAlmacenamiento === "ssd-sata" && perfil === "editor-video") {
    candidatas.push(
      sugerencia(
        "almacenamiento",
        60,
        "Pasá tus proyectos a un SSD NVMe",
        "Para edición, el SATA se queda corto al hacer scrubbing de material pesado: un NVMe multiplica varias veces la velocidad de lectura y elimina los tirones del timeline."
      )
    );
  } else if (entrada.capacidadAlmacenamientoGb < 500) {
    candidatas.push(
      sugerencia(
        "almacenamiento",
        55,
        "Ampliá tu almacenamiento con otro SSD",
        "Con menos de 500GB el disco vive lleno, y un SSD al límite de capacidad además pierde rendimiento. Sumar un segundo disco es más simple que reemplazar el actual."
      )
    );
  }

  // ── GPU ──
  if (gamaGpu === "baja" && PERFILES_GPU_PRIMERO.includes(perfil) && entrada.ramGb >= 16) {
    candidatas.push(
      sugerencia(
        "placaDeVideo",
        88,
        "Actualizá la placa de video",
        perfil === "gamer"
          ? "Con tu RAM ya resuelta, la GPU es lo que limita tus FPS: en juegos es el componente que más rendimiento devuelve por peso invertido."
          : "Tu GPU actual es el limitante para render y encoding por hardware: una placa con más VRAM y encoder dedicado libera al resto del equipo."
      )
    );
  } else if (gamaGpu === "media" && perfil === "gamer" && gamaCpu === "alta") {
    candidatas.push(
      sugerencia(
        "placaDeVideo",
        65,
        "Subí de gama la placa de video",
        "Tu procesador tiene margen de sobra: la GPU es lo único que te separa de más FPS o más resolución. Cualquier otro upgrade quedaría desaprovechado."
      )
    );
  }

  // ── CPU ──
  if (gamaCpu === "baja" && (gamaGpu === "media" || gamaGpu === "alta")) {
    candidatas.push(
      sugerencia(
        "procesador",
        75,
        "Actualizá el procesador",
        "Tu placa de video está siendo frenada por el procesador: la GPU espera trabajo que el CPU no llega a prepararle. Emparejar el CPU libera el rendimiento que ya pagaste."
      )
    );
  } else if (gamaCpu === "baja" && perfil === "programador") {
    candidatas.push(
      sugerencia(
        "procesador",
        65,
        "Actualizá el procesador",
        "Compilar escala con núcleos e hilos, y tu CPU actual es de gama de entrada: para desarrollo rinde más ese cambio que cualquier GPU."
      )
    );
  }

  const sugerencias = candidatas
    .sort((a, b) => b.prioridad - a.prioridad)
    .slice(0, 2)
    .map(({ componente, titulo, explicacion, productoSugerido, urlAfiliado }) => ({
      componente,
      titulo,
      explicacion,
      productoSugerido,
      urlAfiliado,
    }));

  return {
    sugerencias,
    mensajeGeneral:
      sugerencias.length === 0
        ? "Tu equipo está razonablemente balanceado para ese uso: no encontramos un cuello de botella claro que justifique gastar ahora. Si querés más rendimiento, contanos más detalle de tu uso o esperá una buena oferta de GPU."
        : null,
  };
}
