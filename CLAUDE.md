@AGENTS.md
# TecnoYa — Arquitectura de producto, UX, marketing y diseño

## 1. Visión

**TecnoYa — Elegí mejor. Comprá inteligente.**

TecnoYa debe ser un **asistente de compra tecnológica para Argentina**, no un simple catálogo. El usuario llega con una necesidad y TecnoYa lo ayuda a decidir:

- ¿Qué celular compro con $500.000?
- ¿Qué notebook me conviene para estudiar?
- ¿Qué auriculares compro?
- ¿Mi Wi-Fi anda mal?
- ¿Qué cámara de seguridad necesito?
- ¿Qué mouse me conviene?
- ¿Qué PC puedo armar con mi presupuesto?
- ¿Qué componente debería actualizar?
- ¿Este producto realmente vale la pena?

La web debe combinar **productos reales + precios + historial + comparación + recomendación + contenido**, y derivar la compra a Mercado Libre mediante enlaces de afiliado.

---

## 2. Arquitectura general

```text
TECNOYA
│
├── Inicio /
├── Productos
│   ├── Celulares
│   ├── Notebooks
│   ├── PC / Componentes
│   ├── Gaming
│   ├── Audio
│   ├── Monitores
│   ├── Conectividad / Wi-Fi
│   ├── Hogar inteligente / Seguridad
│   └── Accesorios tecnológicos
│
├── Comparar
├── Armá tu PC
├── Actualizá tu PC
├── Ofertas
├── Guías
├── Novedades
└── Alertas
```

La arquitectura técnica actual con Next.js App Router, Server Components, API routes, Prisma y PostgreSQL es una base adecuada. No hace falta rehacerla por marketing: hay que reorganizar principalmente UX, contenido y dominio.

---

## 3. Home

La homepage debe comunicar en segundos:

1. Qué es TecnoYa.
2. Qué problema resuelve.
3. Qué puede hacer el usuario.
4. Por qué confiar.
5. Qué productos/recomendaciones puede encontrar.

### Hero

No usar:

> Todo para tu hogar, al mejor precio

Usar:

# Elegí mejor. Comprá inteligente.

Subtítulo:

> Encontrá la tecnología que realmente necesitás. Comparamos productos, precios y rendimiento para ayudarte a decidir qué comprar.

Buscador:

> ¿Qué estás buscando?

Placeholders:

- ¿Qué celular compro con $500.000?
- Notebook para estudiar
- Auriculares inalámbricos
- PC gamer por $1.000.000
- Repetidor Wi-Fi
- Cámara de seguridad

CTA: **Buscar**

---

## 4. Sección "¿Qué querés hacer?"

Debe estar inmediatamente después del Hero.

### 🛒 Comprar tecnología
Encontrá productos según tu presupuesto y necesidades.
**Explorar productos →**

### ⚔️ Comparar productos
¿Dudás entre dos modelos? Comparalos lado a lado.
**Comparar →**

### 🖥️ Armá tu PC
Decinos para qué la querés usar y cuánto querés gastar. Te recomendamos una configuración.
**Armar mi PC →**

### 🔧 Actualizá tu PC
Contanos qué tenés y descubrí qué conviene cambiar primero sin gastar de más.
**Ver actualización →**

Diseño:
- 4 cards en desktop.
- 2x2 en tablet.
- Stack/carrusel en móvil.
- Icono + título + descripción corta + CTA.
- Una card puede tener acento visual, sin hacer que las demás parezcan secundarias.

---

## 5. Ofertas / oportunidades

Título:

# 🔥 Oportunidades que encontramos

Subtítulo:

> Productos cuyo precio merece una mirada.

Cada card:

- Imagen
- Nombre
- Precio actual
- Precio habitual/histórico
- Variación
- Estado:
  - 🟢 Buen momento
  - 🟡 Precio normal
  - 🔴 Está caro
- TecnoYa Score
- **Ver análisis →**

Nunca inventar precios o descuentos. Los datos deben ser reales y actualizados.

---

## 6. Recomendados por TecnoYa

# ⭐ Recomendados por TecnoYa

Subtítulo:

> Productos que destacan por su relación entre precio, rendimiento y características.

Ejemplo:

**🥇 Mejor celular hasta $500.000**

Producto X — **8.6/10 TecnoYa**

> Buena opción para uso diario, redes sociales, streaming y estudio.

**Ver análisis →**

También mostrar:
- Alternativa
- Mejor opción económica
- Mejor rendimiento

La recomendación debe explicar el motivo.

---

## 7. Categorías

# Explorá por categoría

### 📱 Celulares
Samsung, Motorola, Xiaomi, etc.

### 💻 Notebooks
Estudio, trabajo, productividad y gaming.

### 🖥️ PC y componentes
CPU, GPU, RAM, SSD, motherboards, fuentes, gabinetes.

### 🎮 Gaming
Mouse, teclados, joysticks, monitores, sillas y accesorios.

### 🎧 Audio
Auriculares TWS, vincha y parlantes.

### 📡 Conectividad
Routers, repetidores, Starlink y accesorios de red.

### 🏠 Hogar inteligente
Cámaras Wi-Fi, enchufes inteligentes, sensores y domótica.

### 🔌 Accesorios
Cargadores USB-C, power banks, cables y soportes.

---

## 8. Navegación por presupuesto

# ¿Cuánto querés gastar?

- Hasta $100.000
- $100.000 – $250.000
- $250.000 – $500.000
- $500.000 – $1.000.000
- Más de $1.000.000

Generar páginas útiles e indexables, por ejemplo:

```text
/mejores-celulares-hasta-500000
/mejores-auriculares-hasta-100000
/mejores-notebooks-hasta-800000
```

---

## 9. Página individual de producto

No debe ser solamente imagen + precio + comprar.

Debe responder:

**¿Es bueno? ¿Para quién sirve? ¿Vale la pena? ¿Está a buen precio? ¿Qué alternativas existen?**

Estructura:

```text
Producto
Marca / categoría

⭐ TecnoYa Score: 8.4

Precio actual
Precio habitual
Variación

🟢 Buen precio

[Ver precio en Mercado Libre →]

────────────────
¿Vale la pena?
Conclusión clara.
────────────────
¿Para quién es?
✓ ...
✗ ...
────────────────
Precio histórico
GRÁFICO
────────────────
Características
────────────────
Pros / Contras
────────────────
Comparalo con
────────────────
Alternativas
────────────────
Ver precio en Mercado Libre →
```

Usar **"Ver precio en Mercado Libre"** en lugar de "Comprar", porque TecnoYa no procesa la venta.

---

## 10. TecnoYa Score

Debe ser transparente.

Ejemplo conceptual:

```text
Precio / rendimiento       35%
Características            25%
Precio histórico            15%
Calidad / reputación        15%
Actualidad                  10%
```

Mostrar:

**TecnoYa Score: 8.4/10**

Y:

> ¿Por qué tiene este puntaje?

Explicar los factores.

El peso puede cambiar por categoría. En celulares puede importar cámara/pantalla/batería; en GPUs puede importar rendimiento/consumo/precio.

---

## 11. "¿Vale la pena?"

Debe ser una característica distintiva.

### 🟢 Sí, vale la pena
Buena compra si cumple determinadas condiciones de precio/uso.

### 🟡 Depende
Interesante, pero existe una alternativa superior o depende del usuario.

### 🔴 No lo compraríamos ahora
El precio actual no justifica la compra frente a alternativas.

La conclusión debe basarse en datos y reglas explícitas.

---

## 12. Precio histórico

Guardar:

```text
Producto X

27/08 → $500.000
26/08 → $510.000
25/08 → $515.000
20/08 → $490.000
```

Mostrar:
- Precio actual
- Mínimo registrado
- Máximo registrado
- Precio habitual
- Evolución
- Variación 7/30/90 días cuando haya suficientes datos

Estados:

### 🟢 Buen momento para comprar
### 🟡 Precio normal
### 🔴 Está caro

Si se implementa "precio justo", debe presentarse como **estimación algorítmica**, no como verdad absoluta.

---

## 13. Comparador

# Compará antes de comprar.

Permitir comparar 2–4 productos.

Mostrar:
- Precio
- Precio histórico
- Score
- Especificaciones relevantes
- Rendimiento relativo cuando existan datos confiables
- Pros
- Contras
- Para quién conviene
- Recomendación final

Ejemplo:

**Samsung A16 vs Moto G15**

Final:

> **Nuestra elección: Samsung A16**
>
> Lo elegiríamos si priorizás X.
>
> Elegí el Moto G15 si priorizás Y.

Crear URLs indexables:

```text
/comparar/samsung-a16-vs-moto-g15
```

---

## 14. "Armá tu PC"

Flujo:

```text
¿Qué vas a hacer?
↓
Gaming / edición / estudio / trabajo / streaming...
↓
Presupuesto
↓
Resolución / requisitos opcionales
↓
Configuración recomendada
↓
CPU / GPU / RAM / Motherboard / SSD / Fuente / Gabinete
↓
Compatibilidad
↓
Precio total
↓
Comprar componentes
```

Mostrar:
- Motivo de cada componente
- Compatibilidad
- Consumo estimado
- Margen del presupuesto
- Posibilidad de upgrade
- Alternativa económica
- Alternativa potente

---

## 15. "Actualizá tu PC"

Flujo:

```text
¿Qué tenés?
CPU / GPU / RAM / SSD / Motherboard / Fuente
↓
¿Qué querés mejorar?
↓
Presupuesto
↓
Diagnóstico
↓
¿Qué cambiar primero?
↓
Impacto esperado
↓
Costo
```

Ejemplo:

**Prioridad 1 — GPU** ⭐⭐⭐⭐⭐  
**Prioridad 2 — RAM** ⭐⭐⭐

También decir:

> No recomendamos cambiar X todavía.

---

## 16. Alertas

Permitir:

> Avisarme cuando este producto baje de $X.

Más adelante:

> Avisarme cuando esté en un buen momento para comprar.

Inicialmente por email; posteriormente push/web notifications.

---

## 17. Guías SEO

Contenido orientado a decisiones:

- Qué celular comprar
- Mejores celulares hasta X
- Mejor notebook para estudiar
- Mejor notebook calidad/precio
- Mejores auriculares baratos
- Mejor router
- Mejor repetidor Wi-Fi
- Mejor cámara de seguridad
- Mejor mouse gamer
- Mejor teclado mecánico
- Mejor monitor para gaming
- Cómo elegir una GPU
- Cuánta RAM necesito
- Qué SSD comprar

Cada guía debe enlazar:

**Guía → Productos → Comparaciones → Recomendaciones → Mercado Libre**

Priorizar contenido útil, actualizado y con análisis propio.

---

## 18. Novedades

Las noticias deben servir como adquisición y puerta hacia productos.

Preferir:

> "El nuevo Samsung llegó: ¿conviene frente al A16?"

sobre:

> "Samsung presentó un nuevo celular."

La noticia debe conectar con una decisión de compra.

---

## 19. Sistema de contenido basado en productos

```text
1 producto
│
├── Página de producto
├── Comparación A vs B
├── Guía
├── Ranking
├── "¿Vale la pena?"
├── Video
├── Reel
├── TikTok
└── Story
```

Los datos reales de productos deben alimentar el contenido.

---

## 20. Arquitectura de datos

Mantener PostgreSQL + Prisma.

Entidades sugeridas:

```text
Producto
Categoria
HistorialPrecio
Comparacion
Guia
Novedad
Oferta
Suscriptor
Alerta
EnlaceAfiliado / Tracking
PerfilUso
DiagnosticoPC
ConfiguracionPC
```

Producto:

```text
id
nombre
marca
categoria
slug
precioActual
urlMercadoLibre
imagen
especificaciones
score
fechaActualizacion
```

Historial:

```text
productoId
precio
fecha
fuente
```

Eventos:

```text
product_view
comparison_view
affiliate_click
search
alert_created
pc_build_created
upgrade_diagnosis
```

---

## 21. Funnel

```text
TRÁFICO
   ↓
Landing / Producto / Guía
   ↓
Exploración
   ↓
Comparación
   ↓
Recomendación
   ↓
Precio histórico
   ↓
"¿Vale la pena?"
   ↓
Ver precio en Mercado Libre
   ↓
Compra atribuida
   ↓
Comisión
```

Optimizar la web alrededor de este recorrido.

---

## 22. SEO técnico

Implementar:

- SSR/Server Components donde tenga sentido
- URLs limpias
- Metadata dinámica
- Open Graph
- sitemap
- robots.txt
- canonical
- Schema.org/Product
- Schema.org/Review cuando corresponda
- BreadcrumbList
- ItemList
- Core Web Vitals
- imágenes optimizadas
- enlaces internos
- páginas indexables de comparaciones/rankings

No generar contenido masivo vacío. Cada página debe aportar valor real.

---

## 23. Diseño visual

La web actual es limpia y minimalista, pero debe evolucionar hacia:

# Futurista + tecnológico + premium

Sin convertirse en cyberpunk/gamer exagerado.

### Paleta base

```text
Fondo principal      #07111F
Fondo secundario     #0D1B2A
Cards                #101F33
Cards elevadas       #14263D

Texto principal      #F4F7FB
Texto secundario     #9BAEC4

Cyan/acento          #22D3EE   ← acento único de marca (acción, dato vivo, estado destacado)
Azul eléctrico       #3B82F6   ← tono de apoyo (fondos sutiles, bordes), no protagonista
Violeta/magenta      #C026D3   ← segundo acento, SOLO en gradiente junto a cian

Éxito                #22C55E
Atención             #F59E0B
Error                 #EF4444
```

**Actualizado en el refinamiento visual (2026-08-29) — reemplaza la indicación original de este documento:** cian es el único acento sólido de marca (no "azul + cyan como protagonistas"); azul quedó como tono de apoyo. Violeta se suma como segundo tono, pero únicamente dentro de un gradiente de dos colores (`cian → violeta`) para detalles puntuales: glow de hover en cards, el punto "en vivo" del contador, el número del badge de TecnoYa Score, y CTAs principales acotados a un botón — nunca como fondo de una sección completa ni de una superficie grande (evitar exactamente el efecto "wallpaper"). Verde/amarillo/rojo siguen siendo únicamente para el veredicto de precio, sin mezcla con los acentos de marca — ni siquiera el estado "bueno" cambia de color, como mucho suma el mismo glow de dos tonos alrededor. Referencia técnica completa: `DISENO-TOKENS.md`.

### Estética

Mantener:
- Mucho espacio
- Bordes redondeados
- Tipografía moderna
- Cards limpias
- Jerarquía clara

Agregar:
- Gradientes sutiles
- Glow discreto
- Fondos con degradados radiales
- Grid tecnológico muy tenue
- Hover effects
- Microanimaciones
- Badges
- Indicadores de precio
- Gráficos

Evitar:
- Exceso de neón
- Negro puro en todo
- Animaciones excesivas
- Estética cyberpunk
- Texto pequeño
- Demasiados colores

Objetivo visual:

**Startup tecnológica premium**, no "sitio gamer".

---

## 24. Cards de producto

```text
┌───────────────────────────┐
│       [imagen]            │
│                           │
│ 🟢 Buen precio            │
│                           │
│ Samsung Galaxy A16        │
│ ⭐ 8.4                    │
│                           │
│ $429.999                  │
│ ↓ 8% vs precio habitual   │
│                           │
│ [Ver análisis →]          │
└───────────────────────────┘
```

No saturar la card de especificaciones. La card debe vender el **click hacia el análisis**.

---

## 25. Branding

# TecnoYa

Claim:

# Elegí mejor. Comprá inteligente.

Conceptos secundarios:

- **Compará antes de comprar.**
- **¿Vale la pena?**
- **Encontrá el producto correcto.**
- **La tecnología que necesitás, sin complicarte.**

---

## 26. Principios UX/Marketing

Cada pantalla responde una pregunta:

| Pantalla | Pregunta |
|---|---|
| Producto | ¿Vale la pena? |
| Comparación | ¿Cuál me conviene? |
| Ofertas | ¿Está barato? |
| Historial | ¿Conviene comprar ahora? |
| Armá PC | ¿Qué puedo comprar con mi presupuesto? |
| Actualizá PC | ¿Qué debería cambiar primero? |
| Categorías | ¿Qué opciones tengo? |
| Guías | ¿Qué debería elegir? |

La experiencia debe llevar al usuario de:

**"No sé qué comprar"**

a:

**"Ya sé cuál comprar y por qué."**

---

## 27. Prioridades de desarrollo

### P0 — Antes del lanzamiento

1. Productos reales
2. Precios reales
3. Links de afiliado reales
4. Categorías
5. Página de producto
6. Búsqueda
7. Comparador
8. TecnoYa Score
9. Historial de precios
10. CTA Mercado Libre
11. Tracking de clicks
12. Homepage nueva

### P1 — Siguiente etapa

1. Armá tu PC
2. Actualizá tu PC
3. Ofertas
4. Guías
5. Alertas
6. Rankings
7. Páginas SEO por presupuesto

### P2 — Evolución

1. Recomendador inteligente
2. Alertas automáticas
3. Personalización
4. Historial avanzado
5. Detección de oportunidades
6. Más categorías tecnológicas

---

## 28. Regla principal

No construir TecnoYa como:

> "Una web que muestra productos de Mercado Libre."

Construirla como:

> **"Una herramienta que ayuda a una persona a tomar una decisión de compra tecnológica."**

Mercado Libre es donde termina la transacción.

**TecnoYa es donde se toma la decisión.**

---

## 29. Alcance

TecnoYa se concentra exclusivamente en tecnología.

Categorías posibles:
- Celulares
- Computación
- Gaming
- Audio
- Conectividad
- Redes
- Seguridad electrónica
- Cámaras
- Domótica
- Impresión 3D
- Accesorios tecnológicos
- Wearables
- Smart TV y dispositivos electrónicos

Otros nichos como hogar general, deportes, mascotas, etc. son proyectos/marcas independientes y NO forman parte de TecnoYa.

---

## 30. Objetivo final

Construir una plataforma que combine:

```text
DATOS
+
PRECIOS
+
HISTORIAL
+
COMPARACIÓN
+
RECOMENDACIÓN
+
CONTENIDO
+
SEO
+
AFILIACIÓN
```

para convertirse en:

# **El lugar al que una persona entra antes de comprar tecnología.**

---

## **Regla de trabajo: avanzar por PLAN.md**

Al empezar una sesión:

1. Leé PLAN.md y tomá solo el primer ítem con casillas sin tildar.
2. Hacelo completo, sin adelantar ítems posteriores.
3. Verificá su "Listo cuando" con comandos reales: tsc --noEmit, npm run lint y npm run build. Si algo no se puede verificar, decilo y no tildes.
4. Tildá las casillas cumplidas en PLAN.md.
5. Hacé commit en una rama de trabajo (nunca en main) con un mensaje claro.
6. Frená y dejá un resumen de 3 líneas: qué se hizo, qué quedó, qué decisión necesita Damián.

Criterios:

- Prioridad: terminar y publicar. Si algo no hace falta para el MVP, no se hace.
- No inventar precios, descuentos ni datos de productos.
- Nunca poner secretos en el repo. Las variables de producción se cargan en el servidor.
- No publicar, pagar ni tocar credenciales sin aprobación de Damián.
- Comentarios en el código: cortos y concretos.
