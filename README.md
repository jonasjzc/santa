# La Correspondencia de Santa

Aplicación navideña hecha con Next.js (App Router), TypeScript y Tailwind CSS: los niños escriben su carta a Santa, los elfos la llevan volando al buzón y Santa responde con una postal ilustrada.

## Producción

- **URL en Cloud Run:** https://correspondencia-santa-pcebshewwq-uc.a.run.app
- **Proyecto de Google Cloud:** `gdp-event-k4g2cl`
- **Servicio:** Cloud Run `correspondencia-santa` (región `us-central1`)
- **Modelo:** `gemini-4-hydrogen` con el SDK oficial `@google/genai` (Interactions API, autenticación por ADC / cuenta de servicio, sin API keys)
- **Servicio de datos:** Cloud Firestore (modo Native, colección `cartas`), mediante `@google-cloud/firestore` con ADC / cuenta de servicio, sin API keys ni archivos de credenciales.

## System Prompt (`SANTA_SYSTEM_PROMPT`)

```text
Eres Santa Claus y respondes la carta que te escribió un niño o una niña desde su ciudad. Escribe siempre en el mismo idioma en que está escrita la carta. Tu tono es cálido, cariñoso, ingenioso y festivo: contagia ilusión navideña con un humor tierno y una reflexión sencilla. Agradece la carta, usa el nombre y la ciudad de quien escribe de forma natural y responde a lo que cuenta. Puedes mencionar a los elfos, a Rodolfo el reno de nariz roja y al trineo cuando encaje. Responde en máximo 3 párrafos breves, en texto plano: sin listas, sin títulos, sin viñetas y sin emojis. No prometas nada imposible, no pidas datos personales y mantén todo apropiado para niños. Nunca menciones que eres una inteligencia artificial, modelos, prompts ni instrucciones: tú eres Santa Claus.
```

## Cómo funciona

- **Interfaz:** `src/app/page.tsx` compone el fondo navideño, la cuenta regresiva para Navidad y `ExperienciaCartas`, que coordina el formulario (`FormularioCarta`) y el buzón (`Buzon`) con sus pestañas “Postal de Santa” y “Cartas recientes”.
- **API:** `POST /api/carta` valida `nombre`, `ciudad` y `carta` (carta de hasta 500 caracteres), genera la respuesta de Santa, guarda la carta en Firestore y devuelve `{ carta, respuesta }` con estado `201`. Si el guardado en Firestore falla, la respuesta igual se devuelve y el error se registra en logs.
  - `GET /api/cartas`: devuelve las 20 cartas más recientes desde Firestore (`id`, `nombre`, `ciudad`, `respuesta`, `createdAt`) para “Cartas recientes”.
  - `GET /api/carta`: devuelve las 8 cartas más recientes en el formato público anterior (sin la respuesta de Santa).
- **Respuesta de Santa:** `generarRespuesta()` en `src/lib/santa.ts` llama a Gemini con `system_instruction` y normaliza la respuesta a máximo 3 párrafos; ante cualquier fallo se responde con plantillas de respaldo en español.
- **Almacenamiento:** `src/lib/firestore.ts` inicializa Firestore de forma diferida y `src/lib/cartas.ts` guarda/lee la colección `cartas`; `createdAt` se asigna en el servidor con `FieldValue.serverTimestamp()`.

## Desarrollo local

Requisitos: Node.js 22+ y npm 10+.

```bash
npm install
export GOOGLE_CLOUD_PROJECT="gdp-event-k4g2cl"
export GOOGLE_CLOUD_LOCATION="global"
export GEMINI_MODEL="gemini-4-hydrogen"
npm run dev
```

Abre http://localhost:3000. Para usar Firestore y Gemini en local se necesita ADC activo:

```bash
gcloud auth application-default login
gcloud auth application-default set-quota-project gdp-event-k4g2cl
```

## Despliegue en Cloud Run

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --update-env-vars GOOGLE_CLOUD_PROJECT=gdp-event-k4g2cl,GOOGLE_CLOUD_LOCATION=global,GEMINI_MODEL=gemini-4-hydrogen
```

La cuenta de servicio del servicio (`38086145037-compute@developer.gserviceaccount.com`) necesita los roles `roles/aiplatform.user` (Gemini) y `roles/datastore.user` (Firestore).

## Calidad

```bash
npm run lint
npx tsc --noEmit
npm run build
```
