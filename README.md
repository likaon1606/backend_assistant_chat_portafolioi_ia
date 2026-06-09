# backend_assistant_chat_portafolio_ia

API del asistente IA del portafolio de [Ariel Fuentes García](https://portafolio-renovado.vercel.app/).

## Stack

- Node.js + Express
- Groq + LangChain
- Documentación en `docs/`

## Rutas

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Estado del servicio |
| GET | `/api/assistant/status` | IA habilitada / modelo |
| GET | `/api/assistant/faq` | Preguntas frecuentes |
| POST | `/api/assistant/chat` | Chat con el asistente |

## Desarrollo local

```bash
cp .env.example .env
# Edita GROQ_API_KEY en .env
npm install
npm run dev
```

El front local apunta a `http://localhost:3004/api/assistant`.

## Despliegue en Clever Cloud

1. Crea una app **Node.js** y conecta este repositorio.
2. Comando de arranque: `npm start`
3. Variables de entorno:

```env
ASSISTANT_AI_ENABLED=true
AI_PROVIDER=groq
GROQ_API_KEY=tu_clave
AI_MODEL=llama-3.3-70b-versatile
CORS_ORIGIN=http://localhost:5500,http://127.0.0.1:5500,https://portafolio-renovado.vercel.app
```

4. Copia la URL pública (ej. `https://tu-app.cleverapps.io`) y actualízala en el front:
   - `assistant-api.config.js` → constante `CLEVER_CLOUD_API`

## Front (Vercel)

- Producción: https://portafolio-renovado.vercel.app/
- Config de API: `assistant-api.config.js` en el repo del portafolio
