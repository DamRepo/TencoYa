# TecnoYa Score — cuándo se recalcula

El score vive como columna en `Producto` (`score`, `scoreCalculadoEn`,
`scoreDesglose`) porque depende de datos que no tiene sentido recalcular en
cada carga de página.

La lógica está partida en dos archivos a propósito:
- `src/lib/score.ts` — funciones puras (`calcularScore`,
  `calcularComponentePrecio`, `calcularEstadoPrecio`). Sin `import prisma`.
  Lo importan tanto Server Components como `TarjetaProducto`, que es un
  componente cliente (para el badge de estado de precio 🟢/🟡/🔴).
- `src/lib/scoreRecalculo.ts` — `recalcularScoreProducto`, que sí toca la
  base. Solo lo importan las API routes. Si `score.ts` importara `prisma`
  directo, Next intenta empaquetar `pg` para el browser en cualquier
  componente cliente que dependa de él (pasó: rompía con "Module not found:
  net/tls/util") — de ahí la separación.

## v1 (actual)

Un solo componente: precio actual vs. historial propio (`HistorialPrecio`).
La reputación del vendedor queda diseñada en el desglose (`reputacion: null`)
pero no se calcula todavía — depende de poder identificar el `item_id` real
de un producto en Mercado Libre a partir de la URL de afiliado, y el link
corto que genera la herramienta de afiliados no resuelve a un producto
puntual (ver notas de la sesión 2026-08-28). Cuando eso se resuelva, sumar
el componente no debería requerir otra migración: `scoreDesglose` ya tiene
lugar para él.

## Disparadores de recálculo

| Cuándo | Dónde | Qué hace |
|---|---|---|
| Se crea un producto | `POST /api/productos` | Llama a `recalcularScoreProducto`. Normalmente da `score: null` porque todavía no hay `HistorialPrecio`. |
| Se registra un precio nuevo | `POST /api/productos/[id]/historial-precios` | Agrega el punto a `HistorialPrecio`, actualiza `Producto.precio`, y recalcula. Este es el único lugar que hoy escribe `HistorialPrecio`. |
| A demanda, un producto puntual | `POST /api/productos/[id]/recalcular-score` | Por si se sospecha que quedó desactualizado sin pasar por los casos de arriba. |
| A demanda, todos los productos | `POST /api/productos/recalcular-scores` | Recorre todos los productos y recalcula uno por uno. Pensado para dispararse a mano o desde un cron externo simple (`curl -X POST .../recalcular-scores`). No hay sistema de jobs — si el catálogo crece mucho, esto es lo primero que habría que paginar. |
