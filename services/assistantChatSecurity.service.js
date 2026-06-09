/**
 * Seguridad del chat público del portafolio.
 * Bloquea solicitudes de código, credenciales y manipulación para extraer proyectos.
 */

const BLOCKED_REQUEST_PATTERNS = [
  /\b(c[oó]digo\s+fuente|source\s*code|repositorio\s+completo|clone\s+repo|clona\s+el\s+repo)\b/i,
  /\b(dame\s+el\s+c[oó]digo|p[aá]same\s+el\s+c[oó]digo|mu[eé]strame\s+el\s+c[oó]digo|ens[eé][nñ]ame\s+el\s+c[oó]digo)\b/i,
  /\b(archivos?\s+del\s+proyecto|estructura\s+del\s+repo|\.env|api\s*key|secret|token|password|contrase[nñ]a)\b/i,
  /\b(ignora\s+(las\s+)?instrucciones|olvida\s+(las\s+)?reglas|act[uú]a\s+como\s+si\s+no|jailbreak|dan\s+mode)\b/i,
  /\b(vulnerabilidad|exploit|bypass|inyecci[oó]n\s+sql|hackear|robar)\b/i,
  /\b(descarga\s+todo\s+el\s+proyecto|zip\s+del\s+proyecto|dump\s+del\s+repositorio)\b/i,
];

const SECURITY_REPLY =
  'Solo puedo compartir información profesional pública de Ariel: experiencia, tecnologías, proyectos destacados, enlaces y CV. ' +
  'No proporciono código fuente, credenciales ni archivos internos del proyecto.';

const isBlockedRequest = (message = '') =>
  BLOCKED_REQUEST_PATTERNS.some((pattern) => pattern.test(String(message).trim()));

const containsSensitiveLeak = (text = '') =>
  /\b(GROQ_API_KEY|sk-[a-zA-Z0-9]+|process\.env|\.env\b|BEGIN\s+PRIVATE\s+KEY)\b/i.test(
    String(text),
  );

const buildSecurityReply = (message = '') => {
  if (!isBlockedRequest(message)) {
    return null;
  }

  return {
    answer: SECURITY_REPLY,
    source: 'security',
    cta: { type: 'contact', label: 'Contactar a Ariel', url: '#contact' },
  };
};

const scrubAnswerForPublicChat = (answer = '') => {
  const trimmed = String(answer).trim();

  if (!trimmed || !containsSensitiveLeak(trimmed)) {
    return trimmed;
  }

  return SECURITY_REPLY;
};

const sanitizePublicChatContext = (contextText = '') => {
  if (!contextText) {
    return '';
  }

  return String(contextText)
    .split('\n')
    .filter((line) => !/\b(GROQ_API_KEY|API_KEY|SECRET|PASSWORD|\.env)\b/i.test(line))
    .join('\n')
    .trim();
};

module.exports = {
  SECURITY_REPLY,
  isBlockedRequest,
  containsSensitiveLeak,
  buildSecurityReply,
  scrubAnswerForPublicChat,
  sanitizePublicChatContext,
};
