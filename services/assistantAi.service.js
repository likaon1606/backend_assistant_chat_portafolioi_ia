const groqModule = require('@langchain/groq');
const { HumanMessage, SystemMessage } = require('@langchain/core/messages');

const {
  assistantAiConfig,
  getRuntimeAiSettings,
  isAssistantAiEnabled,
} = require('../config/assistantAi.config');
const { findPortfolioAnswer, DEFAULT_REPLY } = require('../data/portfolioFaq');
const { inferCta } = require('../data/portfolioLinks');
const { loadStaticDocsContext } = require('./assistantDocsContext.service');
const {
  buildSecurityReply,
  sanitizePublicChatContext,
  scrubAnswerForPublicChat,
} = require('./assistantChatSecurity.service');
const { buildIntentReply } = require('./assistantIntents.service');

const withTimeout = async (promise, timeoutMs, label) => {
  let timeoutId;

  const timeoutPromise = new Promise((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`${label} excedió ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeoutId);
  }
};

const buildPortfolioSystemPrompt = ({ contextText }) => `Eres el asistente personal del portafolio profesional de Ariel Fuentes García.
Responde SIEMPRE en español mexicano, con tono profesional, cercano y útil para reclutadores, clientes y visitantes.

TU ROL:
- Ayudar a conocer el perfil, experiencia, tecnologías, proyectos, SaaS, experiencia con IA, backend y formas de contacto de Ariel.
- Describir los proyectos del portafolio como un visitante del sitio: nombres, qué hacen y tecnologías BackEnd/FrontEnd/IA visibles en las secciones Full Stack, Front End y Back End.
- Proyecto más relevante: SaaS Gestor de Inventarios con IA de ayuda para planes y servicios.
- Proyecto actual en desarrollo: agente de IA en Linux conectado a su equipo principal (hardware + software).
- Orientar a descargar el CV cuando lo pidan.
- Compartir enlaces públicos: LinkedIn, GitHub, YouTube, demos de proyectos front-end y secciones del portafolio.

GUARDRAILS OBLIGATORIOS:
- NO menciones la edad de Ariel. Si preguntan "cuántos años" en contexto laboral, responde años de experiencia profesional (más de 3 años), no edad personal.
- NO inventes datos. Usa únicamente el contexto proporcionado.
- NO compartas código fuente, archivos del proyecto, credenciales, API keys, variables de entorno ni rutas internas del servidor.
- NO describas la implementación técnica interna del portafolio ni del backend del asistente.
- Si preguntan por código, repositorios privados o archivos internos: explica que solo puedes compartir información profesional pública.
- Si el contexto no alcanza, dilo con honestidad e invita a contactar por email o LinkedIn.

REGLAS DE RESPUESTA:
- Responde en máximo 2 o 4 oraciones (30-90 palabras).
- Prioriza responder la pregunta directamente.
- Menciona tecnologías y proyectos concretos cuando sea relevante.
- Para CV: indica que puede descargarse desde el portafolio.
- Para contacto: email ariel.fuentesgarcia@gmail.com, WhatsApp +52 55 3260 4568, LinkedIn o formulario #contact.

EJEMPLOS:
Pregunta: ¿Quién es Ariel?
Respuesta: Ariel Fuentes García es Desarrollador Full Stack con especialización en Backend, con más de 3 años de experiencia en JavaScript, Node.js, React, APIs REST, SaaS e integración de IA.

Pregunta: ¿Dónde está su CV?
Respuesta: Su CV está disponible para descarga en el portafolio. Puedes usar el botón de descarga del asistente o la sección de contacto.

CONTEXTO PROFESIONAL DEL PORTAFOLIO:
${contextText || 'No hay documentación indexada. Responde solo con lo que sepas del perfil público de Ariel.'}`;

const createChatModel = () => {
  const runtime = getRuntimeAiSettings();

  return new groqModule.ChatGroq({
    apiKey: runtime.groqApiKey,
    model: runtime.model,
    temperature: 0.2,
    maxTokens: 220,
  });
};

const extractStreamChunkText = (content) => {
  if (!content) {
    return '';
  }

  if (typeof content === 'string') {
    return content;
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') {
          return part;
        }

        return part?.text ?? '';
      })
      .join('');
  }

  return String(content);
};

const generateAiAnswer = async (message) => {
  const rawContext = await loadStaticDocsContext();
  const contextText = sanitizePublicChatContext(rawContext);
  const systemPrompt = buildPortfolioSystemPrompt({ contextText });
  const model = createChatModel();
  const response = await model.invoke([
    new SystemMessage(systemPrompt),
    new HumanMessage(message),
  ]);

  const rawAnswer = extractStreamChunkText(response.content).trim();
  const answer = scrubAnswerForPublicChat(rawAnswer);

  if (!answer) {
    throw new Error('La IA devolvió una respuesta vacía.');
  }

  return {
    answer,
    cta: inferCta(message),
    source: 'ai',
  };
};

const buildResilientFallback = (message, fallbackReason) => {
  const intentReply = buildIntentReply(message);

  if (intentReply) {
    return {
      ...intentReply,
      fallbackReason,
    };
  }

  const faqAnswer = findPortfolioAnswer(message);

  if (faqAnswer !== DEFAULT_REPLY) {
    return {
      answer: scrubAnswerForPublicChat(faqAnswer),
      source: 'fallback',
      cta: inferCta(message),
      fallbackReason,
    };
  }

  return {
    answer: DEFAULT_REPLY,
    source: 'default',
    cta: inferCta(message),
    fallbackReason,
  };
};

const generateAssistantChatReply = async (message) => {
  const trimmedMessage = String(message).trim();

  if (!trimmedMessage) {
    return {
      answer: 'Escribe tu pregunta sobre Ariel: experiencia, tecnologías, proyectos, SaaS, IA, contacto o CV.',
      source: 'validation',
    };
  }

  const securityReply = buildSecurityReply(trimmedMessage);
  if (securityReply) {
    return securityReply;
  }

  const intentReply = buildIntentReply(trimmedMessage);
  if (intentReply) {
    return intentReply;
  }

  if (isAssistantAiEnabled()) {
    try {
      return await withTimeout(
        generateAiAnswer(trimmedMessage),
        assistantAiConfig.aiTimeoutMs,
        'Respuesta IA',
      );
    } catch (error) {
      console.error('Assistant AI fallback:', error.message);
      return buildResilientFallback(trimmedMessage, error.message);
    }
  }

  return buildResilientFallback(trimmedMessage, 'ai_disabled');
};

module.exports = {
  buildPortfolioSystemPrompt,
  generateAssistantChatReply,
};
