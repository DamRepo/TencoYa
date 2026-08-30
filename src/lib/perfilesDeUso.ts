// Tipos y datos de "Armado por Perfil": el usuario elige para qué va a usar
// la PC y ve un build recomendado por tier de presupuesto.
//
// TODO: reemplazar con dato real — los productos, links de afiliado y precios
// se cargan después vía POST /api/productos. Mientras tanto se usan los
// placeholders de abajo.

import {
  BookOpen,
  Building2,
  CircuitBoard,
  Clapperboard,
  Cpu,
  HardDrive,
  Joystick,
  MemoryStick,
  MonitorPlay,
  PlugZap,
  Terminal,
  Video,
  type LucideIcon,
} from "lucide-react";

export const PRODUCTO_PENDIENTE = "Producto a definir";
export const URL_AFILIADO_PENDIENTE = "#";

export type TipoComponente =
  | "procesador"
  | "placaDeVideo"
  | "ram"
  | "almacenamiento"
  | "motherboard"
  | "fuente";

export const ETIQUETAS_COMPONENTE: Record<TipoComponente, string> = {
  procesador: "Procesador",
  placaDeVideo: "Placa de video",
  ram: "Memoria RAM",
  almacenamiento: "Almacenamiento",
  motherboard: "Motherboard",
  fuente: "Fuente",
};

export const ICONOS_COMPONENTE: Record<TipoComponente, LucideIcon> = {
  procesador: Cpu,
  placaDeVideo: MonitorPlay,
  ram: MemoryStick,
  almacenamiento: HardDrive,
  motherboard: CircuitBoard,
  fuente: PlugZap,
};

export type ComponenteBuild = {
  tipo: TipoComponente;
  /** Criterio de hardware recomendado (no un modelo puntual). */
  descripcion: string;
  /** Producto concreto elegido para el build. */
  producto: string;
  urlAfiliado: string;
};

/** Build alternativo dentro del mismo presupuesto, para el comparador. */
export type AlternativaBuild = {
  id: string;
  nombre: string;
  /** Qué prioriza esta variante frente al build recomendado. */
  enfoque: string;
  precioEstimado: number | null;
  resumenComponentes: {
    procesador: string;
    placaDeVideo: string;
    ram: string;
    almacenamiento: string;
  };
};

export type Tier = {
  id: string;
  nombre: string;
  /** Veredicto en una línea que resume para quién es este build. */
  veredicto: string;
  /** Rango estimado en ARS. `null` hasta cargar precios reales. */
  rangoPrecio: { minimo: number | null; maximo: number | null };
  componentes: ComponenteBuild[];
  /** 2-3 líneas técnicas de por qué esta combinación. */
  justificacion: string;
  alternativas: AlternativaBuild[];
};

/** Variante de copy dentro de un mismo perfil (comparten hardware). */
export type VariantePerfil = {
  id: string;
  etiqueta: string;
  copy: string;
};

export type PerfilDeUso = {
  id: string;
  nombre: string;
  icono: LucideIcon;
  descripcionCorta: string;
  tiers: Tier[];
  variantes?: VariantePerfil[];
};

const RANGO_PENDIENTE = { minimo: null, maximo: null };

function componentePendiente(tipo: TipoComponente, descripcion: string): ComponenteBuild {
  return {
    tipo,
    descripcion,
    producto: PRODUCTO_PENDIENTE,
    urlAfiliado: URL_AFILIADO_PENDIENTE,
  };
}

export const PERFILES_DE_USO: PerfilDeUso[] = [
  {
    id: "editor-video",
    nombre: "Editor de video",
    icono: Clapperboard,
    descripcionCorta: "Edición audiovisual: Premiere, DaVinci, After Effects.",
    tiers: [
      {
        id: "economico",
        nombre: "Económico",
        veredicto: "Edita 1080p con timeline fluido sin pagar de más.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6 núcleos / 12 hilos con buen rendimiento multinúcleo"),
          componentePendiente("placaDeVideo", "GPU de entrada con encoder por hardware (NVENC o similar)"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB para sistema y proyectos activos"),
          componentePendiente("motherboard", "Chipset de entrada con al menos un slot M.2 NVMe"),
          componentePendiente("fuente", "600W 80+ Bronze certificada"),
        ],
        justificacion:
          "El cuello de botella en edición no es la GPU: es RAM + almacenamiento NVMe. Con 32GB el timeline no se ahoga con multicapa y el NVMe elimina los tirones al hacer scrubbing. La GPU de entrada alcanza porque el encoder por hardware hace el trabajo pesado de exportación.",
        alternativas: [
          {
            id: "mas-almacenamiento",
            nombre: "Más almacenamiento",
            enfoque: "Sacrifica GPU dedicada por un segundo NVMe para material crudo.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos / 12 hilos",
              placaDeVideo: "Gráficos integrados",
              ram: "32GB (2x16)",
              almacenamiento: "2x SSD NVMe 1TB",
            },
          },
          {
            id: "mas-cpu",
            nombre: "Más CPU",
            enfoque: "Prioriza núcleos para exportar más rápido, resigna capacidad de disco.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "8 núcleos / 16 hilos",
              placaDeVideo: "GPU de entrada con encoder",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 500GB",
            },
          },
        ],
      },
      {
        id: "equilibrado",
        nombre: "Equilibrado",
        veredicto: "4K con proxies y multicámara liviana sin frustraciones.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "8 núcleos / 16 hilos de generación reciente"),
          componentePendiente("placaDeVideo", "GPU media con 12GB de VRAM y encoder de última generación"),
          componentePendiente("ram", "64GB (2x32) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4"),
          componentePendiente("motherboard", "Chipset medio con dos slots M.2 y buena VRM"),
          componentePendiente("fuente", "750W 80+ Gold certificada"),
        ],
        justificacion:
          "Para 4K la VRAM empieza a importar: 12GB evitan que los efectos acelerados por GPU se queden sin memoria. Los 64GB de RAM permiten caché de previsualización generosa y el NVMe Gen4 mueve material 4K sin proxies en códecs livianos.",
        alternativas: [
          {
            id: "mas-gpu",
            nombre: "Más GPU",
            enfoque: "Para quien usa muchos efectos acelerados; resigna la mitad de la RAM.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "8 núcleos / 16 hilos",
              placaDeVideo: "GPU alta con 16GB VRAM",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 2TB Gen4",
            },
          },
        ],
      },
      {
        id: "alto-rendimiento",
        nombre: "Alto rendimiento",
        veredicto: "4K/6K multicámara y color en RAW sin mirar la barra de progreso.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "12-16 núcleos tope de línea de consumo"),
          componentePendiente("placaDeVideo", "GPU alta con 16GB+ de VRAM y doble encoder"),
          componentePendiente("ram", "96-128GB en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4/Gen5 + NVMe 4TB para material"),
          componentePendiente("motherboard", "Chipset tope con tres slots M.2 y VRM robusta"),
          componentePendiente("fuente", "1000W 80+ Gold/Platinum certificada"),
        ],
        justificacion:
          "En RAW 6K el flujo satura CPU, RAM y disco a la vez: acá no hay un solo cuello de botella, hay tres. El doble encoder exporta mientras seguís editando y los 128GB de RAM sostienen caché de color y composiciones pesadas de After Effects.",
        alternativas: [
          {
            id: "workstation",
            nombre: "Enfoque workstation",
            enfoque: "Más núcleos de CPU para render 3D híbrido, GPU un escalón abajo.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "16+ núcleos HEDT",
              placaDeVideo: "GPU media-alta 12GB",
              ram: "128GB (4x32)",
              almacenamiento: "2x SSD NVMe 2TB",
            },
          },
        ],
      },
    ],
  },
  {
    id: "arquitecto",
    nombre: "Arquitecto / Render 3D",
    icono: Building2,
    descripcionCorta: "AutoCAD, Revit, Lumion, Twinmotion y render en tiempo real.",
    tiers: [
      {
        id: "economico",
        nombre: "Económico",
        veredicto: "AutoCAD y Revit fluidos en proyectos chicos y medianos.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6 núcleos con frecuencia alta en single-core"),
          componentePendiente("placaDeVideo", "GPU de entrada-media con 8GB de VRAM"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB"),
          componentePendiente("motherboard", "Chipset de entrada con slot M.2 NVMe"),
          componentePendiente("fuente", "650W 80+ Bronze certificada"),
        ],
        justificacion:
          "Revit y AutoCAD dependen más de la frecuencia por núcleo que de la cantidad de núcleos: un CPU de 6 núcleos rápidos rinde mejor que uno de 12 lentos. Los 8GB de VRAM alcanzan para vistas 3D y Lumion en calidad media; 32GB de RAM evitan que los modelos con vínculos se arrastren.",
        alternativas: [
          {
            id: "solo-cad",
            nombre: "Solo CAD 2D/3D",
            enfoque: "Sin render en tiempo real: resigna GPU y suma un segundo disco.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos frecuencia alta",
              placaDeVideo: "GPU de entrada 6GB",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 1TB + HDD 2TB",
            },
          },
        ],
      },
      {
        id: "equilibrado",
        nombre: "Equilibrado",
        veredicto: "Modelás en Revit y renderizás en Lumion sin cambiar de máquina.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "8 núcleos con el mejor single-core de su rango"),
          componentePendiente("placaDeVideo", "GPU media-alta con 12GB de VRAM"),
          componentePendiente("ram", "64GB (2x32) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4"),
          componentePendiente("motherboard", "Chipset medio con dos slots M.2"),
          componentePendiente("fuente", "750W 80+ Gold certificada"),
        ],
        justificacion:
          "Lumion y Twinmotion son casi 100% GPU: los 12GB de VRAM permiten escenas con vegetación y texturas 4K sin recortes. El CPU de single-core alto mantiene Revit ágil en modelos grandes, y 64GB de RAM bancan Revit + Lumion abiertos a la vez.",
        alternativas: [
          {
            id: "mas-gpu-render",
            nombre: "Más GPU",
            enfoque: "Renders más pesados en Lumion; resigna RAM para modelos BIM enormes.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "8 núcleos single-core alto",
              placaDeVideo: "GPU alta 16GB",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 2TB Gen4",
            },
          },
        ],
      },
      {
        id: "alto-rendimiento",
        nombre: "Alto rendimiento",
        veredicto: "Recorridos en tiempo real y renders 4K de escenas complejas.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "12-16 núcleos con frecuencia alta sostenida"),
          componentePendiente("placaDeVideo", "GPU tope de consumo con 16GB+ de VRAM"),
          componentePendiente("ram", "96-128GB en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4 + NVMe 2TB para bibliotecas"),
          componentePendiente("motherboard", "Chipset tope con tres slots M.2"),
          componentePendiente("fuente", "1000W 80+ Gold certificada"),
        ],
        justificacion:
          "Las escenas urbanas con cientos de assets saturan VRAM antes que cualquier otra cosa: 16GB+ es la diferencia entre renderizar y recortar la escena. La RAM alta sostiene el modelo BIM completo con vínculos, y los núcleos extra aceleran los renders de CPU cuando Lumion no es el pipeline.",
        alternativas: [
          {
            id: "doble-gpu",
            nombre: "Estación de render",
            enfoque: "Pensada para render por GPU (V-Ray/D5): prioriza VRAM total sobre CPU.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "12 núcleos",
              placaDeVideo: "GPU tope 24GB",
              ram: "96GB",
              almacenamiento: "SSD NVMe 4TB",
            },
          },
        ],
      },
    ],
  },
  {
    id: "gamer",
    nombre: "Gamer",
    icono: Joystick,
    descripcionCorta: "Desde 1080p competitivo hasta 4K con todo al máximo.",
    tiers: [
      {
        id: "economica-eficaz",
        nombre: "Económica pero eficaz",
        veredicto: "1080p a 60+ FPS en juegos actuales, sin humo.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6 núcleos / 12 hilos de gama media"),
          componentePendiente("placaDeVideo", "GPU de entrada-media con 8GB de VRAM"),
          componentePendiente("ram", "16GB (2x8) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB"),
          componentePendiente("motherboard", "Chipset de entrada con slot M.2 NVMe"),
          componentePendiente("fuente", "600W 80+ Bronze certificada"),
        ],
        justificacion:
          "A 1080p el limitante es la GPU: conviene poner ahí cada peso antes que en un procesador tope de gama que va a quedar esperando. 16GB de RAM alcanzan hoy, y el doble canal es gratis si comprás 2x8 en vez de 1x16 — hasta 15% de FPS de diferencia.",
        alternativas: [
          {
            id: "competitivo",
            nombre: "eSports competitivo",
            enfoque: "Para shooters a 144Hz en bajo: más CPU, GPU similar.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos frecuencia alta",
              placaDeVideo: "GPU de entrada-media 8GB",
              ram: "16GB (2x8) 3600MHz",
              almacenamiento: "SSD NVMe 500GB",
            },
          },
          {
            id: "usada-inteligente",
            nombre: "Mercado renovado",
            enfoque: "GPU de generación anterior con más VRAM al mismo precio.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos / 12 hilos",
              placaDeVideo: "GPU gen. anterior 12GB",
              ram: "16GB (2x8)",
              almacenamiento: "SSD NVMe 1TB",
            },
          },
        ],
      },
      {
        id: "media-gama",
        nombre: "Media gama",
        veredicto: "1440p alto/ultra a 100+ FPS: el punto dulce precio-rendimiento.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6-8 núcleos de generación reciente"),
          componentePendiente("placaDeVideo", "GPU media con 12GB de VRAM"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB Gen4"),
          componentePendiente("motherboard", "Chipset medio con buena VRM"),
          componentePendiente("fuente", "750W 80+ Gold certificada"),
        ],
        justificacion:
          "1440p es el mejor trato de la generación: exige menos GPU que 4K pero se ve notablemente mejor que 1080p. Los 12GB de VRAM son el piso sano para texturas en ultra de acá a unos años, y 32GB de RAM cubren los juegos que ya piden más de 16.",
        alternativas: [
          {
            id: "mas-vram",
            nombre: "Más VRAM",
            enfoque: "GPU con 16GB pensando en texturas futuras; CPU un escalón abajo.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos",
              placaDeVideo: "GPU media 16GB",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 1TB Gen4",
            },
          },
        ],
      },
      {
        id: "alta-gama",
        nombre: "Alta gama",
        veredicto: "4K con ray tracing o 1440p a 240Hz: sin concesiones.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "8+ núcleos tope de línea gamer"),
          componentePendiente("placaDeVideo", "GPU alta con 16GB+ de VRAM"),
          componentePendiente("ram", "32GB (2x16) de frecuencia alta"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4"),
          componentePendiente("motherboard", "Chipset tope con VRM robusta"),
          componentePendiente("fuente", "1000W 80+ Gold certificada"),
        ],
        justificacion:
          "En 4K la GPU es el 70% del rendimiento: acá sí se justifica el tope de línea. El CPU importa para sostener los 1% lows en alta tasa de refresco, y la fuente de 1000W deja margen para los picos transitorios que las GPU grandes generan.",
        alternativas: [
          {
            id: "silenciosa",
            nombre: "Build silenciosa",
            enfoque: "Mismo rendimiento priorizando refrigeración y acústica.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "8 núcleos con undervolt",
              placaDeVideo: "GPU alta 16GB (3 ventiladores)",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 2TB Gen4",
            },
          },
        ],
      },
    ],
  },
  {
    id: "programador",
    nombre: "Programador",
    icono: Terminal,
    descripcionCorta: "Desarrollo web, mobile, backend, contenedores y VMs.",
    tiers: [
      {
        id: "economico",
        nombre: "Económico",
        veredicto: "Desarrollo web y backend fluido con IDE + navegador + Docker.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6 núcleos / 12 hilos con gráficos integrados"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB"),
          componentePendiente("motherboard", "Chipset de entrada con salida de video y M.2"),
          componentePendiente("fuente", "500W 80+ Bronze certificada"),
        ],
        justificacion:
          "Compilar y correr contenedores castiga RAM y CPU, no GPU: los gráficos integrados alcanzan y ese presupuesto va a 32GB de RAM, que es lo que evita el swapping con Docker + IDE + navegador con 40 pestañas. El NVMe acelera los builds que tocan miles de archivos chicos.",
        alternativas: [
          {
            id: "doble-monitor",
            nombre: "Doble monitor",
            enfoque: "Suma GPU de entrada para 2-3 monitores; resigna capacidad de disco.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos / 12 hilos",
              placaDeVideo: "GPU de entrada multi-salida",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 500GB",
            },
          },
        ],
      },
      {
        id: "equilibrado",
        nombre: "Equilibrado",
        veredicto: "Monorepos, microservicios y VMs sin que el fan despegue.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "8-12 núcleos con buen multinúcleo"),
          componentePendiente("ram", "64GB (2x32) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4"),
          componentePendiente("motherboard", "Chipset medio con dos slots M.2 y 2.5GbE"),
          componentePendiente("fuente", "650W 80+ Gold certificada"),
        ],
        justificacion:
          "Los builds de monorepos escalan casi lineal con los núcleos, y 64GB permiten levantar el stack completo local (DB + servicios + Kubernetes liviano) sin apagar nada. El segundo M.2 separa el sistema de los volúmenes de contenedores, que degradan rápido cualquier disco.",
        alternativas: [
          {
            id: "ml-local",
            nombre: "ML local",
            enfoque: "Suma GPU con 12GB+ de VRAM para correr modelos locales.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "8 núcleos",
              placaDeVideo: "GPU media 12-16GB",
              ram: "64GB (2x32)",
              almacenamiento: "SSD NVMe 2TB Gen4",
            },
          },
        ],
      },
      {
        id: "alto-rendimiento",
        nombre: "Alto rendimiento",
        veredicto: "Compilaciones pesadas, IA local y entornos multi-VM sin espera.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "16 núcleos tope de línea de consumo"),
          componentePendiente("placaDeVideo", "GPU con 16GB+ de VRAM para inferencia local"),
          componentePendiente("ram", "128GB (4x32)"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen5 + NVMe 2TB secundario"),
          componentePendiente("motherboard", "Chipset tope con tres slots M.2 y 10GbE opcional"),
          componentePendiente("fuente", "850W 80+ Gold certificada"),
        ],
        justificacion:
          "Con 16 núcleos un build que tardaba 10 minutos baja a 3, y eso se multiplica por cada iteración del día. Los 128GB permiten VMs + contenedores + modelos de IA locales en simultáneo, y la VRAM de 16GB corre modelos de tamaño medio cuantizados sin salir a la nube.",
        alternativas: [
          {
            id: "servidor-casero",
            nombre: "Workstation + homelab",
            enfoque: "Prioriza núcleos y RAM ECC sobre GPU; pensada para virtualización.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "16+ núcleos con ECC",
              placaDeVideo: "GPU de entrada",
              ram: "128GB ECC",
              almacenamiento: "2x SSD NVMe 2TB en espejo",
            },
          },
        ],
      },
    ],
  },
  {
    id: "streamer",
    nombre: "Streamer / Creador",
    icono: Video,
    descripcionCorta: "Jugar y transmitir a la vez, grabar y editar contenido.",
    tiers: [
      {
        id: "equilibrado",
        nombre: "Equilibrado",
        veredicto: "Stream a 1080p60 mientras jugás, sin sacrificar FPS.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "8 núcleos / 16 hilos"),
          componentePendiente("placaDeVideo", "GPU media con encoder dedicado (NVENC/AV1) y 12GB"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB para grabaciones"),
          componentePendiente("motherboard", "Chipset medio con USB generoso para periféricos"),
          componentePendiente("fuente", "750W 80+ Gold certificada"),
        ],
        justificacion:
          "Jugar y transmitir a la vez exige un encoder dedicado: NVENC o AV1 por hardware libera al CPU de codificar con x264, que es lo que tira los FPS abajo. Los 2TB no son lujo — una sesión de grabación local a buen bitrate son 20-40GB por hora.",
        alternativas: [
          {
            id: "doble-pc-lite",
            nombre: "Cámara y overlays pesados",
            enfoque: "Más CPU para OBS con filtros y tracking; GPU un escalón abajo.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "12 núcleos",
              placaDeVideo: "GPU media 12GB",
              ram: "32GB (2x16)",
              almacenamiento: "SSD NVMe 2TB",
            },
          },
        ],
      },
      {
        id: "alto-rendimiento",
        nombre: "Alto rendimiento",
        veredicto: "Stream 1440p/4K, grabación en alta calidad y edición en la misma máquina.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "12-16 núcleos tope de consumo"),
          componentePendiente("placaDeVideo", "GPU alta con doble encoder AV1 y 16GB+"),
          componentePendiente("ram", "64GB (2x32)"),
          componentePendiente("almacenamiento", "SSD NVMe 2TB Gen4 + NVMe 4TB para material"),
          componentePendiente("motherboard", "Chipset tope con captura y USB abundante"),
          componentePendiente("fuente", "1000W 80+ Gold certificada"),
        ],
        justificacion:
          "El doble encoder permite transmitir y grabar en calidades distintas a la vez, sin tocar el CPU. Los núcleos extra son para editar el VOD mientras el equipo sigue renderizando clips, y el disco de 4TB es la biblioteca de material que todo creador termina acumulando.",
        alternativas: [
          {
            id: "estudio",
            nombre: "Estudio completo",
            enfoque: "Suma placa de captura para consola/cámara; GPU un escalón abajo.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "16 núcleos",
              placaDeVideo: "GPU media-alta 16GB",
              ram: "64GB (2x32)",
              almacenamiento: "SSD NVMe 2TB + 4TB",
            },
          },
        ],
      },
    ],
  },
  {
    id: "uso-liviano",
    nombre: "Uso liviano",
    icono: BookOpen,
    descripcionCorta: "Docencia, estudio y oficina: documentos, aulas virtuales, videollamadas.",
    variantes: [
      {
        id: "docente",
        etiqueta: "Soy docente",
        copy: "Ideal para planificar clases, armar material didáctico y corregir sin esperas.",
      },
      {
        id: "estudiante",
        etiqueta: "Estudio / trabajo de oficina",
        copy: "Ideal para cursar, entregar trabajos y tener mil pestañas abiertas sin drama.",
      },
    ],
    tiers: [
      {
        id: "basica",
        nombre: "Básica",
        veredicto: "Todo lo esencial, enciende rápido y no se cuelga.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "4-6 núcleos con gráficos integrados"),
          componentePendiente("ram", "16GB (2x8) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 500GB"),
          componentePendiente("motherboard", "Chipset de entrada con salida de video doble"),
          componentePendiente("fuente", "450W 80+ certificada"),
        ],
        justificacion:
          "Para ofimática el salto de calidad no lo da el procesador: lo da el SSD. Un equipo con NVMe enciende en segundos y abre todo al instante; con 16GB de RAM las videollamadas y las pestañas conviven sin trabarse. Los gráficos integrados sobran para este uso.",
        alternativas: [
          {
            id: "mini-pc",
            nombre: "Mini PC",
            enfoque: "Mismo rendimiento en formato compacto y silencioso para escritorios chicos.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "4-6 núcleos móviles",
              placaDeVideo: "Gráficos integrados",
              ram: "16GB",
              almacenamiento: "SSD NVMe 500GB",
            },
          },
        ],
      },
      {
        id: "comoda",
        nombre: "Cómoda",
        veredicto: "Margen de sobra para multitarea pesada y durar muchos años.",
        rangoPrecio: RANGO_PENDIENTE,
        componentes: [
          componentePendiente("procesador", "6 núcleos de generación reciente con gráficos integrados"),
          componentePendiente("ram", "32GB (2x16) en doble canal"),
          componentePendiente("almacenamiento", "SSD NVMe 1TB"),
          componentePendiente("motherboard", "Chipset de entrada-medio con dos M.2"),
          componentePendiente("fuente", "550W 80+ Bronze certificada"),
        ],
        justificacion:
          "La diferencia con la Básica es margen: 32GB y 1TB hacen que el equipo siga siendo cómodo dentro de cinco años, no solo hoy. Si editás algún video ocasional para clase o usás herramientas más pesadas, este tier lo absorbe sin pensarlo.",
        alternativas: [
          {
            id: "con-gpu",
            nombre: "Con GPU de entrada",
            enfoque: "Para diseño liviano o juego casual; resigna la mitad de la RAM.",
            precioEstimado: null,
            resumenComponentes: {
              procesador: "6 núcleos",
              placaDeVideo: "GPU de entrada 8GB",
              ram: "16GB (2x8)",
              almacenamiento: "SSD NVMe 1TB",
            },
          },
        ],
      },
    ],
  },
];

export function obtenerPerfil(id: string): PerfilDeUso | undefined {
  return PERFILES_DE_USO.find((perfil) => perfil.id === id);
}
