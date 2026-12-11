# **PLAN TecnoYa: MVP de carga manual y publicación**

Objetivo: sitio publicado en el VPS, con productos cargados a mano desde el celular, links de afiliado con conteo de clics y sin depender de la API de Mercado Libre.

Estado base (leído del repo el 11/12/2026): las páginas ya leen de la base, existe GET /api/productos, hay login admin con cookie y una sola carpeta de migración por cambio. Falta lo de abajo.

Cada ítem se tilda solo cuando se cumple su "Listo cuando". Un ítem por sesión.

## **Ítem 0. Seguridad antes de publicar**

- [ ] 0.1 Pasar el repo de GitHub a privado (lo hace Damián en Settings del repo).
- [x] 0.2 Poner detrás del login admin las rutas que hoy están abiertas: POST /api/productos, POST /api/productos/recalcular-scores, POST /api/productos/[id]/recalcular-score, POST /api/productos/[id]/historial-precios. La opción más simple es moverlas bajo /api/admin.
- [x] 0.3 Endurecer el login: comparar el secreto en tiempo constante, limitar intentos por IP y guardar en la cookie un valor derivado (hash o token firmado) en lugar del ADMIN_SECRET en claro.
- [x] 0.4 Proteger /api/mercadolibre/conectar y /callback con el login admin, o desactivarlas en producción mientras no se use la API de ML.

Listo cuando: las rutas del 0.2 y 0.4 responden 401 sin cookie, el login bloquea tras varios intentos fallidos y el ADMIN_SECRET ya no viaja en la cookie.

## **Ítem 1. Carga manual desde el celular**

- [ ] 1.1 Modo manual en /admin/cargar-producto: título, precio, moneda, URL de imagen, categoría, subcategoría, link de afiliado y 3 a 5 características. Sin llamadas a Mercado Libre.
- [ ] 1.2 Permitir imágenes remotas en next.config.ts solo de los hosts que se usen.
- [ ] 1.3 Lista de productos en el admin con editar precio, editar datos y borrar. Cada cambio de precio guarda una fila en HistorialPrecio con la fecha.
- [ ] 1.4 Mostrar en el sitio "precio de referencia al día X, puede variar" junto al precio.

Listo cuando: se carga un producto completo desde el celular en menos de 2 minutos y aparece en su categoría y en su página de detalle.

## **Ítem 2. Conteo de clics**

- [ ] 2.1 Modelo ClickAfiliado (productoId, fecha, origen) y migración.
- [ ] 2.2 Ruta /go/[id] que registra el clic sin bloquear y redirige al link de afiliado.
- [ ] 2.3 Reemplazar los links directos a urlAfiliado en tarjetas y detalle por /go/[id], con rel="sponsored nofollow noopener".
- [ ] 2.4 Vista simple en el admin con clics por producto de los últimos 7 y 30 días.

Listo cuando: un clic en "Ver precio en Mercado Libre" suma 1 en el admin y abre el link de afiliado correcto.

## **Ítem 3. Verificación de build**

- [ ] 3.1 npm ci, prisma generate, tsc --noEmit, npm run lint y npm run build pasan sin errores.
- [ ] 3.2 Arreglar la referencia a AGENTS.md en CLAUDE.md: el archivo no está en el repo. Crearlo o sacar la línea.

Listo cuando: los cuatro comandos terminan sin errores en limpio.

## **Ítem 4. Despliegue en el VPS**

- [ ] 4.1 Postgres de producción en el VPS, con usuario propio y sin puerto abierto al exterior.
- [ ] 4.2 Variables de entorno de producción (DATABASE_URL, ADMIN_SECRET nuevo y largo) cargadas en el servidor, nunca en el repo.
- [ ] 4.3 prisma migrate deploy, build, y proceso con systemd o pm2.
- [ ] 4.4 Nginx como proxy a la app, HTTPS y Cloudflare ya apuntando a la IP del VPS.
- [ ] 4.5 Copias de seguridad diarias de la base.

Listo cuando: https://tecnoya.com.ar muestra el sitio, el admin carga productos desde el celular y existe una copia de seguridad restaurable.

## **Ítem 5. Contenido inicial**

- [ ] 5.1 Cargar 15 productos reales de PC, componentes y gamer, con link de afiliado propio.
- [ ] 5.2 Probar comprando o clickeando 3 links de punta a punta y confirmar que el clic figura en el panel de afiliados de Mercado Libre.

Listo cuando: hay 15 productos publicados y los links de prueba figuran en el panel de afiliados.

## **Ítem 6. CazaOfertas con el mismo código**

- [ ] 6.1 Configuración por sitio (nombre, colores, categorías, dominio) en un solo archivo.
- [ ] 6.2 Segundo despliegue con su propio dominio y su propia base.

Listo cuando: CazaOfertas está publicada y se carga desde el mismo tipo de admin.

## **Fuera de alcance por ahora**

OAuth y API de Mercado Libre, cron de precios, puntaje con reputación, comparador avanzado, alertas por email, video automático.
