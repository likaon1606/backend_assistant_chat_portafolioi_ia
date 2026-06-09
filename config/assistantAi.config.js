const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const ROOT_DIR = path.resolve(__dirname, '..');

const resolveConfigPath = (envValue, fallbackPath) => {
  const target = envValue || fallbackPath;
  return path.isAbsolute(target) ? target : path.resolve(ROOT_DIR, target);
};

const resolveDefaultDocsDir = () => path.join(ROOT_DIR, 'docs');

const parseBoolean = (value, defaultValue = false) => {
  if (value === undefined || value === '') {
    return defaultValue;
  }

  return ['true', '1', 'yes', 'on'].includes(String(value).toLowerCase());
};

const parsePositiveInt = (value, defaultValue) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : defaultValue;
};

const assistantAiConfig = {
  docsDir: process.env.ASSISTANT_DOCS_DIR
    ? resolveConfigPath(process.env.ASSISTANT_DOCS_DIR, 'docs')
    : resolveDefaultDocsDir(),
  aiTimeoutMs: parsePositiveInt(process.env.ASSISTANT_AI_TIMEOUT_MS, 15000),
  cvPublicPath:
    process.env.CV_PUBLIC_PATH ||
    '/src/docs/CV ARIEL FUENTES GARCIA_DESARROLLADOR_WEB.pdf',
};

const getRuntimeAiSettings = () => ({
  enabled: parseBoolean(process.env.ASSISTANT_AI_ENABLED, false),
  provider: (process.env.AI_PROVIDER || 'groq').toLowerCase(),
  groqApiKey: process.env.GROQ_API_KEY || '',
  model: process.env.AI_MODEL || 'llama-3.3-70b-versatile',
});

const isAssistantAiEnabled = () => {
  const runtime = getRuntimeAiSettings();

  if (!runtime.enabled) {
    return false;
  }

  if (runtime.provider === 'groq') {
    return Boolean(runtime.groqApiKey);
  }

  return false;
};

const getAssistantAiPublicStatus = () => {
  const runtime = getRuntimeAiSettings();

  return {
    enabled: isAssistantAiEnabled(),
    provider: runtime.provider,
    model: runtime.model,
    docsDir: assistantAiConfig.docsDir,
    cvPath: assistantAiConfig.cvPublicPath,
  };
};

module.exports = {
  assistantAiConfig,
  getRuntimeAiSettings,
  isAssistantAiEnabled,
  getAssistantAiPublicStatus,
};
