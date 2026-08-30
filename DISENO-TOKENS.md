# Tokens de diseño — TecnoYa

Referencia corta de los tokens definidos en `src/app/globals.css` (`@theme`) y cuándo usar cada uno. Parte del rediseño visual UI iniciado 2026-08-29 (ver CLAUDE.md sección 23). No define nada nuevo que Tailwind 4 ya resuelva — solo documenta la paleta, la tipografía y las reglas de marca.

## Color

| Token | Valor | Uso |
|---|---|---|
| `bg-fondo` | `#07111f` | Fondo base de página |
| `bg-fondo-secundario` | `#0d1b2a` | Fondos de sección alternados, footer, imágenes placeholder |
| `bg-card` | `#101f33` | Cards |
| `bg-card-elevada` | `#14263d` | Cards destacadas / modales |
| `border-borde` | `#1e304a` | Bordes de card por defecto |
| `text-texto` | `#f4f7fb` | Texto principal |
| `text-texto-secundario` | `#9baec4` | Texto secundario, metadata |

### Acento — regla de marca: **un solo acento base, un segundo tono solo en gradiente**

- `text-acento` / `bg-acento` / `border-acento` (`#22d3ee`, cian) es el color de acción, dato vivo y estado destacado: CTAs primarios, links activos, score, contador en vivo, glow de hover. Si un elemento nuevo necesita "llamar la atención", usa `acento` sólido — no introduzcas un tercer color de marca.
- `azul` (`#3b82f6`) sigue existiendo como token porque componentes ya escritos lo usan (ej. hover de páginas viejas del armador de PC), pero es **tono de apoyo**: fondos sutiles, bordes secundarios, nunca protagonista en componentes nuevos.
- `violeta` (`#c026d3`, refinamiento visual — paleta) es un **segundo acento**, y se usa **solo junto a `acento`** en un gradiente de dos tonos (`from-acento to-violeta`), nunca solo y nunca como color de texto/fondo sólido. Reglas de uso:
  - **Sí**: glow de hover en cards (`.hover-glow-acento`/`.glow-acento`, ya en dos tonos), el punto "en vivo" del HUD, el número del badge de TecnoYa Score, CTAs principales puntuales (botones, no secciones enteras).
  - **No, nunca**: fondo de una sección completa ni de una superficie grande (una card entera, un banner). Si dudás si un uso es demasiado, elegí la versión más contenida — ver el ejemplo real en `src/app/page.tsx`: la card "Comprar tecnología" y el banner de alertas de precio pasaron de relleno completo en gradiente a fondo sólido + gradiente puntual en el borde/CTA, exactamente por esta regla.
  - El badge de veredicto de precio (`BadgeVeredictoPrecio`) es la excepción explícita: su relleno de color (éxito/atención/error) **nunca** lleva el gradiente de acento — ver la sección de abajo. Solo su estado "bueno" suma el glow de dos tonos *alrededor*, sin tocar el relleno.

### Semánticos — veredicto de precio

| Token | Valor | Significado |
|---|---|---|
| `text-exito` / `bg-exito` | `#22c55e` | Positivo — buen precio / mínimo histórico |
| `text-atencion` / `bg-atencion` | `#f59e0b` | Neutro / a mirar — precio estable |
| `text-error` / `bg-error` | `#ef4444` | Alerta — precio caro / variable |

Regla: estos tres colores se comunican **siempre con texto**, nunca con el emoji de semáforo (🟢/🟡/🔴). Es la razón por la que `ICONOS_ESTADO_PRECIO` en `src/lib/score.ts` se reemplaza en Fase B por el badge de veredicto. Esta regla no cambia con la introducción de `violeta`: el color de precio sigue siendo puramente semántico, nunca de marca.

## Tipografía

- `font-sans` (Inter, ya cargada en `layout.tsx`): todo el texto — títulos, párrafos, labels, botones.
- `font-mono` (JetBrains Mono, cargada en `layout.tsx` vía `next/font/google`): **exclusivamente** precios, porcentajes y contadores (ej. HUD de la home, variación de precio, `TecnoYa Score`). No es una preferencia estética — es regla de marca: cualquier número que represente un dato vivo o monetario va en mono, todo lo demás en sans.

## Espaciado y radios

No se define una escala nueva — el código ya usa consistentemente la escala por defecto de Tailwind 4. Convención observada, para mantener consistencia en componentes nuevos:

- `rounded-2xl`: contenedor de card.
- `rounded-xl`: elementos internos (imagen, bloques).
- `rounded-full`: badges, pills, botones pequeños.
- `rounded-lg`: botones/CTAs de ancho completo.

## Glow de acento

Clases utilitarias `.glow-acento` / `.hover-glow-acento` (definidas en `globals.css`): borde + sombra sutil en base a **acento + violeta** (dos tonos, desde el refinamiento de paleta), para estados destacados (hover de card, elemento activo, badge de precio "bueno"). Reemplaza sombras duras o glassmorphism genérico.
