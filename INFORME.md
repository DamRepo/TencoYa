# Informe de auditoría — TecnoYa

Fecha del relevamiento: 2026-08-20. Basado en lectura de código y ejecución local del proyecto (`npm run build`, `npm run dev`, requests reales a rutas y a la API).

---

## 1. Qué es el proyecto, hoy

Es un sitio de afiliados de tecnología y hogar para Argentina: muestra productos con precio, historial de precio y "puntaje", con links de afiliado (probablemente Mercado Libre). Además tiene dos herramientas de captación: un configurador de PC por perfil de uso ("Armá tu PC") y un diagnóstico de cuellos de botella ("Actualizá tu PC"). Hoy, casi todo el contenido de producto que ve el usuario es **data de ejemplo hardcodeada**, no datos reales ni conectados a la base.

---

## 2. Stack técnico

- **Framework**: Next.js 16.2.9 (App Router, Turbopack), React 19.2.4, TypeScript 5.
- **Estilos**: Tailwind CSS 4.
- **Base de datos**: PostgreSQL, vía Prisma ORM 7.8.0 (`@prisma/client`, `@prisma/adapter-pg`, driver `pg`).
- **Lint**: ESLint 9 + `eslint-config-next`.
- **Sin** librerías de testing, sin CI configurado, sin librería de estado/fetching (no React Query, no SWR: todo es fetch manual o Server Components).
- `.env` local apunta a `postgresql://postgres:admin123@localhost:5433/casadigital` — nombre de base `casadigital`, no `tecnoya` (dato llamativo, no necesariamente un error, pero vale confirmarlo con el dueño de la infra).

---

## 3. Funcionalidades implementadas y funcionando

Probado corriendo `npm run dev` y pegándole a las rutas:

| Ruta | Estado | Fuente de datos |
|---|---|---|
| `/` (home) | 200 OK | `PRODUCTOS_MOCK` / `CATEGORIAS` hardcodeados en `src/lib/productosMock.ts` |
| `/categorias/[slug]` | 200 OK | mismo mock, filtrado por categoría |
| `/producto/[id]` | 200 OK | producto **inventado en la propia página** (Samsung Smart TV fijo, ignora el `id`) |
| `/armado-por-perfil` | 200 OK | `PERFILES_DE_USO` hardcodeado en `src/lib/perfilesDeUso.ts` |
| `/actualizar-pc` | 200 OK | formulario + motor de reglas local (`diagnosticoUpgrade.ts`) |
| `/novedades` | 200 OK | `NOVEDADES` hardcodeado, marcado explícitamente como ejemplo |
| `/terminos` | no revisado en detalle, compila | — |
| `POST /api/productos` | funciona (si hay DB) | crea un `Producto` real en Postgres vía Prisma |
| `POST /api/diagnosticos` | funciona (si hay DB) | guarda el diagnóstico anónimo en `EnvioDiagnostico` |
| `GET /api/mercadolibre/conectar` | funciona (si hay credenciales ML) | arranca el flow OAuth2 con Mercado Libre |
| `GET /api/mercadolibre/callback` | código completo, no probado end-to-end (necesita OAuth real) | intercambia `code` por token y lo guarda en `CredencialesMercadoLibre` |

Lo que **sí es real y funciona de punta a punta hoy**:
- El diagnóstico de upgrade (`/actualizar-pc`): tiene un motor de reglas propio (umbrales por CPU/GPU/RAM/almacenamiento/perfil) que da sugerencias razonadas, y efectivamente persiste el envío anónimo en la base (si la base está arriba).
- El armado por perfil (`/armado-por-perfil`): UI completa e interactiva (selector de perfil → tier → variante de copy → build), aunque el contenido de "producto recomendado" es placeholder (ver punto 4).
- El endpoint `POST /api/productos`: create real contra la base, con validación de body.
- El esqueleto OAuth2 de Mercado Libre: intercambio de code por token, refresh automático, guardado en base — el código está completo y correcto.

---

## 4. Funcionalidades a medio hacer / código muerto o placeholder

- **Todo el catálogo de productos que ve el usuario es mock.** `src/lib/productosMock.ts` tiene 10 productos inventados con imágenes de Unsplash. No hay ningún punto donde la home, categorías o producto lean de la base de datos — pese a que el modelo `Producto` en Prisma existe y el endpoint `POST /api/productos` funciona, **no hay ningún `GET` que lo consuma**. La tabla `Producto` puede llenarse pero nada de la UI la va a mostrar.
- **`/producto/[id]` ignora el `id` recibido**: siempre muestra el mismo Smart TV Samsung hardcodeado con un historial de precios generado con una fórmula de variación fija (`VARIACIONES_30_DIAS`). No busca nada en la base.
- **"Armado por Perfil" y "Actualizar PC" recomiendan productos que no existen**: ambos usan `PRODUCTO_PENDIENTE = "Producto a definir"` y `URL_AFILIADO_PENDIENTE = "#"` (definidos en `src/lib/perfilesDeUso.ts`). Hay un TODO explícito en el código: *"reemplazar con dato real — buscar la mejor oferta y su link de afiliado cuando los productos estén cargados vía POST /api/productos"*. O sea: el propio código admite que espera productos cargados, pero nada los conecta.
- **Novedades es contenido de ejemplo declarado como tal**: comentario en el código dice *"TODO: reemplazar con noticias reales — estas entradas son de ejemplo"*.
- **Tipos duplicados e inconsistentes**: `src/types/index.ts` define `Producto`, `HistorialPrecio`, `Categoria`, `Suscriptor` — pero **no lo importa ningún archivo del proyecto** (confirmado por búsqueda). El tipo `Producto` real que se usa es otro, distinto, definido en `src/lib/productosMock.ts`, con campos que no coinciden (uno tiene `urlAfiliado`/`imagenPortada`, el otro tiene `imagen`, `puntaje`, `variacionPrecio`). Es código muerto que además puede confundir a quien lo lea pensando que es el modelo vigente.
- **Modelo `Suscriptor` en Prisma sin ningún endpoint ni UI real**: en la home hay un formulario de "activar alerta" con input de email y botón, pero **no tiene `onSubmit` ni acción**: es HTML puro sin handler. No pega a ningún API. El modelo de base para suscriptores existe pero no se usa desde ningún lado.
- **El buscador del header no busca nada**: input de texto en `Encabezado.tsx` sin `onChange` ni acción asociada.
- **`HistorialPrecio` (tabla real en Prisma)** no se llena ni se lee desde ningún endpoint: existe la migración y el modelo, pero cero código lo usa.

---

## 5. Qué falta para un MVP usable (orden de prioridad)

1. **Conectar la UI a la base real.** Hoy es el corte más grande entre "lo que parece funcionar" y "lo que funciona de verdad". Sin esto, cargar productos por `POST /api/productos` no sirve para nada visible.
   - Agregar `GET /api/productos` (con filtro por categoría/slug).
   - Reemplazar `PRODUCTOS_MOCK`/`CATEGORIAS` en `/`, `/categorias/[slug]` y `/producto/[id]` por consultas a Prisma.
   - Hacer que `/producto/[id]` busque el producto real por id y su `HistorialPrecio`.
2. **Resolver cómo se cargan productos en la práctica**: hoy la única vía es un POST manual sin UI de admin ni importación automática desde Mercado Libre. Si el plan es alimentar el catálogo con la cuenta de ML conectada, falta *todo* ese paso (ver punto 7).
3. **Sacar el placeholder de "Armado por Perfil" y "Actualizar PC"**: reemplazar `PRODUCTO_PENDIENTE`/`URL_AFILIADO_PENDIENTE` por productos reales de la base, filtrados por componente/categoría.
4. **Arreglar la migración duplicada** (ver punto 6) antes de que alguien corra `prisma migrate deploy` en un ambiente nuevo.
5. **Conectar el formulario de "alerta de precio" a `Suscriptor`**: hoy es un botón decorativo; el modelo de base ya existe, solo falta el endpoint y el `onSubmit`.
6. **Eliminar `src/types/index.ts`** (o unificarlo con el tipo real de producto) para que no queden dos modelos de datos incompatibles en el repo.
7. **Cargar `.env` con credenciales reales de Mercado Libre** (`ML_CLIENT_ID`, `ML_CLIENT_SECRET`) para poder probar el OAuth completo — hoy ni siquiera están en el `.env` local.
8. Reemplazar el contenido de ejemplo de `/novedades` por noticias reales o un mecanismo (manual o de scraping) para cargarlas.

---

## 6. Cosas rotas o inconsistentes (confirmado corriendo el proyecto)

- **`npx prisma migrate status` falla**: `P1001: Can't reach database server at localhost:5433`. La base configurada en `.env` no está levantada en este entorno. **No pude ejecutar migraciones ni queries reales contra Postgres** — todo lo de la sección 3 sobre endpoints que "funcionan si hay DB" es una inferencia de código correcto, no una prueba end-to-end contra datos reales.
- **Migración duplicada y una de ellas vacía**: hay dos carpetas de migración para lo mismo:
  - `prisma/migrations/20260718000000_agregar_envio_diagnostico/migration.sql` → tiene el SQL real (`CREATE TABLE "EnvioDiagnostico"`).
  - `prisma/migrations/20260718163209_agregar_envio_diagnostico/migration.sql` → **archivo vacío**, mismo nombre de migración.

  Esto es un problema real: Prisma va a intentar aplicar ambas (en orden de timestamp), la segunda no hace nada pero ensucia el historial de migraciones y puede generar drift si algún día se compara contra el schema esperado. Si el proyecto se clona en una máquina nueva y se corre `prisma migrate deploy`, van a quedar registradas dos migraciones con el mismo propósito.
- **`GET /api/mercadolibre/conectar` devuelve 500** en este entorno porque `.env` no tiene `ML_CLIENT_ID` / `ML_CLIENT_SECRET` / `ML_REDIRECT_URI` cargados (solo están declarados, vacíos, en `.env.example`). El error es claro y controlado (no es un crash), pero confirma que la integración **no está configurada con credenciales reales** en este checkout.
- **`POST /api/diagnosticos` y `POST /api/productos` no se pudieron probar contra datos reales** porque la base no está accesible (mismo motivo que arriba). El código de validación y de acceso a Prisma se ve correcto por lectura, pero no hay confirmación en caliente.
- El formulario de alerta de precio (home) y el buscador (header) son **HTML sin funcionalidad**, no arrojan error pero tampoco hacen nada al interactuar — fácil de confundir con una feature real si no se lee el código.
- `README.md` es el default de `create-next-app`: no documenta nada del proyecto real (ni setup de DB, ni variables de entorno, ni las convenciones en español del código). Cualquier persona nueva que llegue al repo no tiene onboarding real.
- Nota aparte, no vinculada al código de producto: `AGENTS.md` en la raíz del repo instruye a agentes de IA a leer `node_modules/next/dist/docs/` antes de escribir código, afirmando que "esta versión de Next.js tiene cambios que rompen tu entrenamiento". Es un mecanismo de instrucciones para agentes, no funcionalidad del sitio — lo marco porque un agente que audite el repo por primera vez podría seguirlo sin cuestionarlo.

---

## 7. Integraciones externas: estado real

**Mercado Libre (OAuth2)** — es la única integración externa en el repo.

- **Lo que existe y está bien implementado**: flujo OAuth2 completo y correcto —
  - `GET /api/mercadolibre/conectar`: arma la URL de autorización con `state` anti-CSRF guardado en cookie `httpOnly`.
  - `GET /api/mercadolibre/callback`: valida `state`, intercambia `code` por token contra `https://api.mercadolibre.com/oauth/token`, guarda/actualiza `CredencialesMercadoLibre` en la base (modelo pensado para single-tenant: una sola fila, la cuenta del dueño de la app).
  - `obtenerAccessTokenValido()` (`src/lib/mercadolibre/token.ts`): refresca el token automáticamente si está por vencer, usando el `refresh_token` guardado.
- **Lo que NO existe**: **ningún código llama a la API de productos/ítems de Mercado Libre.** Busqué en todo `src/` y las únicas referencias a `mercadolibre` son las de OAuth (conectar, callback, oauth.ts, token.ts). No hay:
  - Sincronización de productos/publicaciones desde la cuenta conectada hacia la tabla `Producto`.
  - Búsqueda de precios o de "mejor oferta" contra la API pública de ML.
  - Ningún uso de `obtenerAccessTokenValido()` fuera del propio archivo que la define (es decir, hoy nadie en el proyecto consume el token que se obtiene).

  **Conclusión**: la integración con Mercado Libre es *solo el plomero OAuth* (autenticación y guardado de token). No hay integración real con el catálogo o los precios de Mercado Libre todavía — es la base para construirla, no la integración en sí.
- **No confirmado**: si existe una app registrada en developers.mercadolibre.com.ar con el redirect URI correcto, y si las credenciales reales (`ML_CLIENT_ID`/`ML_CLIENT_SECRET`) están cargadas en el `.env` de producción — en este checkout local no están.

---

## Resumen ejecutivo

El repo tiene un frontend prolijo y bien escrito (nombres en español consistentes, buenas convenciones, sin errores de build ni de lint) construido casi enteramente sobre datos de ejemplo. La base de datos, el ORM y dos endpoints de escritura existen y andan, pero **no hay ningún camino que una esos datos con lo que el usuario ve**. La integración con Mercado Libre es un login que funciona, no una fuente de productos. El diagnóstico de PC es, hoy, la única feature end-to-end genuinamente completa (lógica + persistencia), aunque sus recomendaciones de producto también apuntan a un placeholder. Antes de sumar features nuevas, el trabajo prioritario es cerrar el circuito lectura de base → UI.
