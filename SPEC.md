# SPEC — La Correspondencia de Santa

## Objetivo

Ofrecer una experiencia navideña cálida y mágica, cómoda en celular, donde un niño escribe una carta a Santa Claus, ve cómo los elfos se la llevan volando hasta el buzón del Polo Norte y recibe una postal ilustrada con la respuesta de Santa. La aplicación está pensada para desplegarse en Google Cloud Run y transmite la ilusión de esperar a Santa con pergaminos, nieve animada, muñecos de nieve, estrellas y una cuenta regresiva para Navidad.

---

## Stack técnico

- **Next.js 16 (App Router)** con Turbopack.
- **React 19** y **TypeScript** en modo estricto.
- **Tailwind CSS 4** (`@tailwindcss/turbopack`) con tokens de diseño propios (`@theme inline`) y estilos complementarios en `src/app/globals.css`.
- **Tipografías**: Fraunces (títulos, display) y Nunito (cuerpo), cargadas con `next/font/google`.
- **Sin librerías de animación**: keyframes CSS y tiempos controlados en React; toda animación respeta `prefers-reduced-motion`.
- **API Routes** de Next.js para el backend (`/api/carta` y `/api/cartas`), runtime Node.js.
- **IA**: SDK oficial **`@google/genai`** (v3+) para el modelo `gemini-4-hydrogen`, configurado para **Gemini platform (antes Vertex AI)** con `enterprise: true` y autenticación por **ADC / cuenta de servicio** (sin API keys). Proyecto, ubicación y modelo se leen de variables de entorno (`GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION`, `GEMINI_MODEL`).
- **Almacenamiento en Cloud Firestore** (modo Native, colección `cartas`) mediante `@google-cloud/firestore` con ADC / cuenta de servicio, sin API keys.
- **Salida standalone** de Next (`output: "standalone"`) y **Docker** multi-etapa para Cloud Run.
- **Ilustración y decoraciones**: SVG originales del proyecto, sin assets de terceros.
- **Calidad**: ESLint (`eslint-config-next`) y TypeScript (`tsc --noEmit`).

---

## Funcionalidades

### Formulario

- Campos **“Tu nombre”**, **“Tu ciudad”** y **“Tu carta para Santa”** con etiquetas visibles, autocompletado y validación accesible (`aria-invalid`, `aria-describedby`, mensajes por campo en español).
- **Chips de sugerencias** para empezar a escribir (“Querido Santa, este año…”, “Me porté muy bien porque…”, “Lo que más deseo es…”, “Gracias por la nieve y…”, “Te cuento un secreto…”): son excluyentes (uno u otro), reemplazan la sugerencia activa conservando el texto adicional, se desactivan al pulsarlos de nuevo y se deshabilitan cuando ya no caben en el límite.
- **Contador de caracteres** `X / 500` con `aria-live="polite"` y aviso visual al acercarse al límite; el texto se corta en 500 caracteres.
- **Botón “Enviar carta al Polo Norte”** con estado de carga y bloqueo mientras se envía o vuela la carta.
- Validación compartida cliente/servidor en `src/lib/validacion.ts`: los tres campos son obligatorios, nombre hasta 60 caracteres, ciudad hasta 80 y carta hasta 500. El servidor rechaza además cuerpos mayores a 8 KB y JSON inválido.
- Flujo por **cards** en una sola columna (mismo comportamiento en móvil y escritorio):
  1. Primero se muestra únicamente la card del **formulario**.
  2. Al enviar, se muestra una **pantalla completa de carga** del color de la noche con el mensaje **“Los elfos están entregando tu carta…”** arriba, la ilustración de vuelo (`public/ilustracion-santa-vuelo.svg`) columpiándose en el centro, unos puntitos dorados con “Volando hacia el buzón del Polo Norte” debajo y un **avión de papel** que cruza la pantalla entre copos y destellos hacia el buzón (trayectoria distinta en escritorio y móvil).
  3. Al aterrizar, la pantalla de vuelo desaparece y se muestra la card del **buzón** con la postal revelada (y sus pestañas “Postal de Santa” / “Cartas recientes”), más un botón **“← Escribir otra carta”** para volver a la card del formulario.
  - Con `prefers-reduced-motion` no hay vuelo ni nieve: la postal aparece con un fundido breve (~150 ms) tras ~300 ms.
- Envío real por `POST /api/carta`; errores de red o de validación se muestran sin perder lo escrito.

### Postal

- Pestaña **“Postal de Santa”** dentro del buzón.
- Mientras no hay envío muestra un estado vacío con la ilustración y una invitación a escribir; tras el envío muestra la **postal mágica**:
  - **Ilustración original de Santa en su trineo junto a Rodolfo**, el reno de nariz roja que titila (brillo, tamaño y una chispita cercana), sobre un pueblo nevado con muñecos de nieve; el SVG se muestra directamente, sin marco de fotografía.
  - **Respuesta de Santa** generada en el servidor con Gemini (modelo `gemini-4-hydrogen` por defecto) mediante `generarRespuesta()` en `src/lib/santa.ts`, usando un `system_instruction` que pide a Santa un tono cálido, ingenioso y festivo, en el mismo idioma de la carta y en máximo 3 párrafos (se renderizan como párrafos separados). Si Gemini falla, no hay credenciales o faltan variables de entorno, se responde con las plantillas actuales de respaldo. Incluye línea decorativa, despedida “Con cariño,” y firma “Santa Claus” con sello de lacre.
  - Crédito discreto de la ilustración (arte propio del proyecto, dedicado a CC0; detalle en `CREDITS.md`).
- **Cuenta regresiva para Navidad** en la cabecera: días, horas y minutos hasta el 25 de diciembre a las 00:00 (hora local), actualizada cada segundo; el 25 de diciembre muestra “¡Feliz Navidad!” y cuenta para el año siguiente. Evita desajustes de hidratación mostrando `--` hasta montar en cliente.

### Cartas recientes

- Pestaña **“Cartas recientes”** con las últimas 20 cartas guardadas en Firestore (más recientes primero), mostrando inicial, nombre, ciudad, tiempo relativo y extracto de la respuesta de Santa.
- La lista se carga con `GET /api/cartas`, que devuelve solo `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.
- La nueva carta aparece primero en cuanto se envía y la lista se refresca con `GET /api/cartas` al terminar el vuelo.
- Estados de lista vacía (“El buzón espera su primera carta”) y de error tolerado (se conserva la lista local si falla el refresco).
- La página se renderiza dinámicamente (`export const dynamic = "force-dynamic"`) para mostrar las cartas vigentes al cargar.

### Otros elementos de la experiencia

- Nieve animada en tres intensidades con posiciones deterministas, estrellas titilantes, pinos en silueta y muñecos de nieve en el fondo (ocultos en móvil).
- Paneles tipo **pergamino** con rodillo de madera, papel envejecido y doble filete decorativo.
- Pestañas del buzón accesibles por teclado (`role="tablist"`, flechas ←/→, Home/End).
- Cada paso vive en su propia card centrada (`max-w-2xl`) tanto en móvil como en escritorio, con objetivos táctiles de al menos 44 px e inputs a 16 px.

---

## Estructura de archivos

```text
.
├── Dockerfile                  # Build multi-etapa para Cloud Run (node:22-alpine, usuario no root)
├── .dockerignore               # Excluye node_modules, .next, .git, .env*, docs y auxiliares
├── .gcloudignore               # Excluye node_modules, .next, .git, .env* y auxiliares
├── .gitignore                  # .gitignore estándar de Next.js + .env*
├── next.config.ts              # output: "standalone", reglas de Tailwind/Turbopack
├── package.json / package-lock.json
├── tsconfig.json
├── eslint.config.mjs
├── README.md                   # Guía rápida de desarrollo y despliegue
├── CREDITS.md                  # Créditos de ilustración, tipografías e iconos
├── SPEC.md                     # Este documento
├── public/                     # Activos públicos (vacío por ahora; favicon en src/app/icon.svg)
└── src/
    ├── app/
    │   ├── layout.tsx          # Metadata, lang="es", fuentes Fraunces y Nunito
    │   ├── page.tsx            # Página principal: fondo, cabecera, cuenta regresiva y experiencia
    │   ├── globals.css         # Tokens de color, pergaminos, botones, campos y keyframes
    │   ├── icon.svg            # Favicon (estrella dorada con sobre)
    │   └── api/
    │       ├── carta/
    │       │   └── route.ts    # POST (validar, responder y guardar) y GET (recientes públicos)
    │       └── cartas/
    │           └── route.ts    # GET (20 cartas recientes de Firestore con respuesta)
    ├── components/
    │   ├── ExperienciaCartas.tsx  # Estado compartido, envío, fase de vuelo y entrega
    │   ├── FormularioCarta.tsx    # Formulario, chips, contador y validación
    │   ├── Buzon.tsx              # Pestañas, postal revelada y cartas recientes
    │   ├── VueloCarta.tsx         # Overlay del avión de papel con mensaje y destellos
    │   ├── IlustracionSanta.tsx   # SVG original de Santa, Rodolfo, aldea y muñecos de nieve
    │   ├── CuentaRegresiva.tsx    # Cuenta regresiva dinámica para Navidad
    │   ├── Nieve.tsx              # Copos de nieve animados (desactivados con reduce motion)
    │   ├── MunecoNieve.tsx        # Muñeco de nieve decorativo del fondo
    │   └── Iconos.tsx             # Iconos SVG propios (estrella, sobre, lápiz)
    └── lib/
        ├── types.ts            # Tipos de carta, validación y envío
        ├── validacion.ts       # Reglas y límites compartidos cliente/servidor
        ├── santa.ts            # generarRespuesta(): Gemini vía @google/genai, system_instruction, limpieza a 3 párrafos y plantillas de respaldo
        ├── firestore.ts        # Cliente de Cloud Firestore inicializado de forma diferida
        ├── cartas.ts           # Guardado y lectura de cartas en Firestore
        └── useReducedMotion.ts # Hook de preferencia de movimiento reducido
```

---

## Cómo correr en local

Requisitos: **Node.js 22+** y **npm 10+**.

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000). Para usar otro puerto: `npm run dev -- -p 3000`.

Otros comandos:

```bash
npm run lint      # ESLint
npm run build     # Build de producción (genera .next/standalone)
npm run start     # Sirve el build de producción
```

### Respuesta de Santa con Gemini (opcional en local)

Sin configuración, la app funciona igual usando las plantillas de respaldo. Para que Santa responda con Gemini en local:

1. Autentica con Application Default Credentials (ADC), sin API keys:
   ```bash
   gcloud auth application-default login
   ```
2. Exporta las variables de entorno:
   ```bash
   export GOOGLE_CLOUD_PROJECT="tu-proyecto-de-gcp"
   export GOOGLE_CLOUD_LOCATION="global"         # gemini-4-hydrogen acepta global, us o eu
   export GEMINI_MODEL="gemini-4-hydrogen"         # opcional; este es el valor por defecto
   npm run dev
   ```

Notas:

- El SDK se inicializa con `new GoogleGenAI({ enterprise: true, project, location })` (Gemini platform, ex Vertex AI) y sin `apiKey`.
- Si el proyecto o la ubicación no están definidos, o la llamada falla/timeout, `generarRespuesta()` devuelve la respuesta de una plantilla de respaldo y el flujo de envío no se rompe.
- La petición usa la Interactions API (`ai.interactions.create`) con `system_instruction`, `store: false`, `thinking_level: "low"`, `max_output_tokens: 2048`, timeout de 12 s y reintentos deshabilitados.

Probar la API directamente:

```bash
curl http://localhost:3000/api/carta

curl -X POST http://localhost:3000/api/carta \
  -H 'content-type: application/json' \
  -d '{"nombre":"Emilia","ciudad":"Valparaíso","carta":"Querido Santa, quiero un telescopio."}'
```

Respuestas esperadas:

- `POST` válido → `201` con `{ carta, respuesta }`.
- `POST` con campos vacíos o carta de más de 500 caracteres → `400` con `{ errores }`.
- JSON inválido → `400` con `{ errores: { general } }`.
- Cuerpo mayor a 8 KB → `413`.
- `GET` → `200` con `{ cartas }` (máximo 8, sin `respuesta`).

---

## Cómo desplegar en Cloud Run

La app usa `output: "standalone"` y el `Dockerfile` construye y sirve el servidor standalone en `0.0.0.0:8080` con el usuario sin privilegios `nextjs`.

### Probar la imagen en local

```bash
docker build -t correspondencia-santa .
docker run --rm -p 8080:8080 -e PORT=8080 correspondencia-santa
curl -I http://localhost:8080
curl http://localhost:8080/api/carta
```

### Desplegar desde el código fuente

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

Notas:

- Cloud Run inyecta la variable `PORT`; el contenedor escucha en `HOSTNAME=0.0.0.0` y usa `8080` por defecto.
- `.gcloudignore` y `.dockerignore` excluyen `node_modules`, `.next`, `.git`, cualquier `.env*` y archivos auxiliares.
- **Variables de entorno para Gemini**: `GOOGLE_CLOUD_PROJECT` (proyecto de GCP), `GOOGLE_CLOUD_LOCATION` (para `gemini-4-hydrogen` las ubicaciones soportadas son `global`, `us` y `eu`; se recomienda `global`) y `GEMINI_MODEL` (opcional, por defecto `gemini-4-hydrogen`). Se pasan con `--set-env-vars`; no se necesitan API keys ni secretos.
- **Autenticación**: se usa ADC. En Cloud Run basta con que la cuenta de servicio del servicio (por defecto `Compute Engine default` o una cuenta de servicio dedicada) tenga el rol **Vertex AI User** (`roles/aiplatform.user`) y la API de Vertex AI / Gemini Enterprise Agent Platform habilitada; en local se usa `gcloud auth application-default login`.
- Sin esas variables o si Gemini falla, la app sigue respondiendo con plantillas de respaldo.
- El almacenamiento en **Cloud Firestore** persiste entre instancias y reinicios de Cloud Run; la cuenta de servicio del servicio debe tener el rol **Cloud Datastore User** (`roles/datastore.user`).

Ejemplo con las variables de entorno:

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars GOOGLE_CLOUD_PROJECT=tu-proyecto,GOOGLE_CLOUD_LOCATION=global,GEMINI_MODEL=gemini-4-hydrogen
```

---

## Decisiones tomadas

- **Respuesta de Santa con Gemini y plantillas de respaldo**: `generarRespuesta()` en `src/lib/santa.ts` es `async` y primero llama al modelo mediante el SDK oficial `@google/genai` usando la Interactions API (`ai.interactions.create`), siguiendo la documentación vigente del SDK. El cliente se crea con `enterprise: true`, `project` y `location` (Gemini platform, antes Vertex AI) y **sin `apiKey`**, de modo que la autenticación corre por ADC: cuenta de servicio en Cloud Run o `gcloud auth application-default login` en local. Proyecto, ubicación y modelo salen de `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION` y `GEMINI_MODEL` (por defecto `gemini-4-hydrogen`). El `system_instruction` define a Santa como cálido, cariñoso, ingenioso y festivo, que responde en el mismo idioma de la carta, usa nombre y ciudad, puede mencionar elfos/Rodolfo/trineo y escribe como máximo 3 párrafos en texto plano, sin datos personales ni menciones a IA. La petición envía `store: false` (no guardar la carta en el servicio), `thinking_level: "low"` y `max_output_tokens: 2048` (los tokens de pensamiento comparten presupuesto con la salida; 700 cortaba respuestas), con timeout de 12 s y reintentos deshabilitados para caer rápido al respaldo si hay error (p. ej. 429); no se usan parámetros deprecados (`temperature` está marcado como deprecado en la Interactions API) y la respuesta se normaliza a máximo 3 párrafos. Si la interacción vuelve con un estado distinto de `completed`, se descarta y se usa una plantilla de respaldo para no mostrar respuestas cortadas. Ante cualquier fallo (llamada fallida, timeout, sin credenciales o sin variables de entorno) se usa la respuesta de las 8 plantillas en español, elegidas de forma determinista con un hash FNV-1a + mezcla (murmur) de nombre, ciudad y carta, con la misma firma y el mismo flujo de envío.
- **Cartas guardadas en Cloud Firestore**: `src/lib/firestore.ts` inicializa el cliente de forma diferida con `projectId` desde `GOOGLE_CLOUD_PROJECT`; `src/lib/cartas.ts` guarda cada carta en la colección `cartas` con `createdAt` del servidor (`FieldValue.serverTimestamp()`) y lee las 20 más recientes ordenadas descendentes. Si el guardado falla, el error se registra en logs y la respuesta de Santa igual se devuelve al usuario.
- **Endpoints de lectura**: `GET /api/cartas` devuelve las 20 cartas recientes con `id`, `nombre`, `ciudad`, `respuesta` y `createdAt` para la pestaña “Cartas recientes”; `GET /api/carta` mantiene las 8 más recientes en el formato público anterior sin la respuesta de Santa.
- **Animaciones sin dependencias**: se usan keyframes CSS y estado de React en lugar de una librería de animación; el avión de papel tiene trayectorias responsivas y todo el movimiento se desactiva o acorta con `prefers-reduced-motion`. El pulso de Rodolfo y el brillo del botón solo corren con movimiento permitido.
- **Ilustración propia**: la escena de Santa con Rodolfo, los muñecos de nieve, pinos, estrellas, iconos y avión de papel son SVG/CSS originales del proyecto, dedicados a CC0. Se evita depender de prensa o licencias de imágenes de terceros.
- **Render dinámico**: la página principal es dinámica para leer el buzón vigente desde el servidor; las respuestas de la API se envían con `Cache-Control: no-store`.
- **Accesibilidad y móvil primero**: etiquetas asociadas, pestañas con semántica ARIA y navegación por teclado, mensajes de error y contador con regiones live, foco gestionado al revelar la postal, objetivos táctiles de 44 px o más y sin desbordamiento horizontal en 390 px.
- **Sin cuentas ni autenticación**: se prioriza una experiencia simple, sin cuentas ni formularios extensos; la validación y el límite de tamaño se hacen en el borde de la API y Firestore solo se usa desde el servidor.
- **Diseño tipo pergamino y flujo por cards**: paneles con rodillo de madera, bordes irregulares, papel envejecido y detalles de madera; un solo card visible por paso (formulario → vuelo → buzón con botón para volver a escribir) para una UX clara en móvil y escritorio; paleta pino, arándano, crema, dorado y azul noche con contraste alto en textos.

---

## Pendientes

- **Retención y moderación del buzón**: añadir paginación, retención y moderación del contenido visible en “Cartas recientes” (hoy muestra la respuesta de Santa en la vista pública).
- **Endurecer el uso de Gemini en producción**:
  - Habilitar y verificar el modelo `gemini-4-hydrogen` en la región/proyecto elegidos y probar la llamada real con una cuenta de servicio.
  - Ajustar el prompt y la longitud de salida con cartas reales, y revisar que las respuestas cumplan siempre las reglas de seguridad infantil.
  - Marcadores de seguridad del SDK, filtro de contenido y un registro/telemetría sin datos personales de los niños.
  - Cachear o deduplicar respuestas idénticas para reducir costo y latencia.
- **Extras deseables**:
  - Pruebas automatizadas (unitarias para validación y `generarRespuesta`, incluyendo el caso de fallo con respaldo, y end-to-end para el flujo de envío).
  - Rate limiting y protección anti-abuso en `POST /api/carta`.
  - Compartir la postal generada como imagen en redes o descargarla en PDF.
  - Internacionalizar textos (hoy todo está en español).
  - Persistir el borrador de la carta en `localStorage` para no perderlo al recargar.
