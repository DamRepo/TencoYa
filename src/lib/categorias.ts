// Taxonomía de categorías del sitio (navegación) — sección 7 de CLAUDE.md.
// slug/nombre/icono/descripción son contenido de navegación fijo (no datos
// de producto), por eso viven acá en vez de en la base. La cantidad de
// productos por categoría sí es un dato real y se calcula contra Prisma
// (ver contarProductosPorCategoria en src/lib/productos.ts).
//
// Reemplaza la taxonomía de "hogar" de Fase 1 (smart-tvs, electrodomesticos,
// colchones, etc.), que quedó obsoleta con el pivot de CLAUDE.md hacia
// tecnología de consumo.
//
// Nota — "pc-y-componentes" NO se cruza todavía con los slugs granulares
// que usa Armado por Perfil / Actualizá tu PC para encontrar productos
// (procesador, placaDeVideo, ram, almacenamiento, motherboard, fuente —
// ver src/lib/perfilesDeUso.ts). Son dos catálogos separados hoy: un
// producto con categoria="pc-y-componentes" NO aparece automáticamente
// como recomendación de RAM o procesador en esos flujos, y viceversa. Para
// cruzarlos habría que agregar un segundo campo a Producto (algo como
// "tipoComponente", nullable, solo relevante para esta categoría) — eso
// es un cambio de schema y queda fuera de este prompt a propósito.

import {
  Cable,
  Cctv,
  CircuitBoard,
  Drone,
  Gamepad2,
  Headphones,
  Home,
  Laptop,
  Smartphone,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type CategoriaInfo = {
  slug: string;
  nombre: string;
  /** Ícono SVG — usado en el header de /categorias/[slug] y en la ficha de
   *  producto. La card de la home usa `imagen` en vez de esto. */
  icono: LucideIcon;
  /** Render de producto (PNG con fondo transparente) para la card de la
   *  home. Los nombres de archivo en public/ no siguen el slug: hay
   *  mayúsculas y guiones bajos, por eso se mapea explícito acá. */
  imagen: string;
  descripcion: string;
};

export const CATEGORIAS_INFO: CategoriaInfo[] = [
  {
    slug: "celulares",
    nombre: "Celulares",
    icono: Smartphone,
    imagen: "/celulares.png",
    descripcion: "Samsung, Motorola, Xiaomi, etc.",
  },
  {
    slug: "notebooks",
    nombre: "Notebooks",
    icono: Laptop,
    imagen: "/Notebooks.png",
    descripcion: "Estudio, trabajo, productividad y gaming.",
  },
  {
    slug: "pc-y-componentes",
    nombre: "PC y componentes",
    icono: CircuitBoard,
    imagen: "/pc_y_componentes.png",
    descripcion: "CPU, GPU, RAM, SSD, motherboards, fuentes, gabinetes.",
  },
  {
    slug: "gaming",
    nombre: "Gaming",
    icono: Gamepad2,
    imagen: "/gaming.png",
    descripcion: "Mouse, teclados, joysticks, monitores, sillas y accesorios.",
  },
  {
    slug: "audio",
    nombre: "Audio",
    icono: Headphones,
    imagen: "/audio.png",
    descripcion: "Auriculares TWS, vincha y parlantes.",
  },
  {
    slug: "conectividad",
    nombre: "Conectividad",
    icono: Wifi,
    imagen: "/conectividad.png",
    descripcion: "Routers, repetidores, Starlink y accesorios de red.",
  },
  {
    slug: "hogar-inteligente",
    nombre: "Hogar inteligente",
    icono: Home,
    imagen: "/Hogar_inteligente.png",
    // Sin "Cámaras Wi-Fi": eso ahora vive en la categoría camaras-seguridad.
    descripcion: "Enchufes inteligentes, sensores, iluminación y domótica.",
  },
  {
    slug: "camaras-seguridad",
    nombre: "Cámaras de seguridad",
    icono: Cctv,
    imagen: "/camaras_de_seguridad.png",
    descripcion: "Cámaras IP, videovigilancia y monitoreo del hogar.",
  },
  {
    slug: "drones",
    nombre: "Drones",
    icono: Drone,
    imagen: "/drones.png",
    descripcion: "Drones con cámara, accesorios y repuestos.",
  },
  {
    slug: "accesorios",
    nombre: "Accesorios",
    icono: Cable,
    imagen: "/accesorios.png",
    descripcion: "Cargadores USB-C, power banks, cables y soportes.",
  },
];

export function obtenerCategoriaInfo(slug: string): CategoriaInfo | undefined {
  return CATEGORIAS_INFO.find((cat) => cat.slug === slug);
}

// Categorías que además de /producto/[id] (genérico) tienen su propia ficha
// scopeada por categoría — /notebooks/productos/[id], /celulares/productos/[id]
// (Fase C de la expansión de taxonomía). Sirve para decidir el canonical de
// /producto/[id]: apuntar ahí solo si esa ruta más específica existe de
// verdad, nunca a una URL que 404ea.
export const CATEGORIAS_CON_PAGINA_PRODUCTO = ["notebooks", "celulares"] as const;
