const { findPortfolioFaqEntry } = require('../data/portfolioFaq');
const { matchPersonalIntent } = require('../data/portfolioPersonalIntents');
const {
  buildProjectTechReply,
  INTERVIEW_DEMO_NOTE,
  MOST_RELEVANT_PROJECT_ANSWER,
  CURRENT_PROJECT_ANSWER,
} = require('../data/portfolioProjects');
const { inferCta, PORTFOLIO_LINKS } = require('../data/portfolioLinks');
const { scrubAnswerForPublicChat } = require('./assistantChatSecurity.service');

const matchesPattern = (message, patterns) =>
  patterns.some((pattern) => pattern.test(message));

const CHALLENGING_PROJECT_ANSWER =
  'Su proyecto más desafiante es el agente de IA en Linux que está desarrollando: combina servidor en una PC, conexión con su equipo principal, hardware, software, IA y acceso externo sin depender de pagos por servicios. ' +
  'Entre los proyectos ya construidos, el SaaS Gestor de Inventarios con IA integrada también fue de los más exigentes por su arquitectura Full Stack, roles, inventarios y asistente conversacional.' +
  INTERVIEW_DEMO_NOTE;

const INTERNATIONAL_EXPERIENCE_ANSWER =
  'Ha trabajado para clientes y empresas en Panamá, Colombia, Chile, Argentina, Estados Unidos, Perú y México. Actualmente colabora part time para Brasil.';

const buildIntentReply = (message = '') => {
  const normalizedMessage = String(message).toLowerCase();

  if (
    matchesPattern(normalizedMessage, [
      /proyecto\s+.*(desafiante|desafio|difícil|dificil|complejo|complicado|retador|exigente)/i,
      /(desafiante|desafio|difícil|dificil|complejo|complicado|retador|exigente)\s+.*proyecto/i,
      /cual\s+.*proyecto\s+.*(desafiante|complejo|complicado|difícil|dificil)/i,
    ])
  ) {
    return {
      answer: scrubAnswerForPublicChat(CHALLENGING_PROJECT_ANSWER),
      source: 'intent',
      cta: inferCta(message),
    };
  }

  if (
    matchesPattern(normalizedMessage, [
      /otros\s+pa[ií]ses/i,
      /pa[ií]ses\s+.*(trabajado|trabaja|experiencia)/i,
      /experiencia\s+internacional/i,
      /trabajado\s+para\s+.*(panama|colombia|chile|argentina|brasil|peru|estados\s+unidos)/i,
      /colabora\s+.*brasil/i,
      /part\s*time\s+.*brasil/i,
      /brasil/i,
      /panama|colombia|chile|argentina|peru|estados\s+unidos/i,
    ])
  ) {
    return {
      answer: scrubAnswerForPublicChat(INTERNATIONAL_EXPERIENCE_ANSWER),
      source: 'intent',
      cta: inferCta(message),
    };
  }

  if (
    matchesPattern(normalizedMessage, [
      /proyecto\s+(mas|más)\s+relevante/i,
      /proyecto\s+personal\s+mas\s+importante/i,
      /proyecto\s+destacado/i,
      /saas\s+mas\s+importante/i,
      /proyecto\s+estrella/i,
    ])
  ) {
    return {
      answer: scrubAnswerForPublicChat(MOST_RELEVANT_PROJECT_ANSWER),
      source: 'intent',
      cta: inferCta(message),
    };
  }

  if (
    matchesPattern(normalizedMessage, [
      /proyecto\s+(actual|en\s+desarrollo)/i,
      /que\s+.*desarrollando/i,
      /que\s+.*(construyes|construyendo|trabajando)/i,
      /agente\s+de\s+ia/i,
      /proyecto\s+linux/i,
      /pc\s+con\s+linux/i,
    ])
  ) {
    return {
      answer: scrubAnswerForPublicChat(CURRENT_PROJECT_ANSWER),
      source: 'intent',
      cta: inferCta(message),
    };
  }

  const projectTechReply = buildProjectTechReply(message);
  if (
    projectTechReply &&
    matchesPattern(normalizedMessage, [
      /tecnolog/i,
      /stack/i,
      /que\s+usa/i,
      /con\s+que\s+esta\s+hecho/i,
      /como\s+esta\s+hecho/i,
      /herramientas/i,
    ])
  ) {
    return {
      answer: scrubAnswerForPublicChat(projectTechReply.answer),
      source: 'intent',
      cta: { type: 'projects', label: 'Ver proyectos', url: PORTFOLIO_LINKS.projects },
    };
  }

  const personalIntent = matchPersonalIntent(message);

  if (personalIntent) {
    return {
      answer: scrubAnswerForPublicChat(personalIntent.answer),
      source: 'intent',
      cta: inferCta(message),
    };
  }

  const entry = findPortfolioFaqEntry(message);

  if (!entry) {
    return null;
  }

  const answer = scrubAnswerForPublicChat(entry.answer);
  let cta = inferCta(message);

  if (entry.id === 'cv') {
    cta = { type: 'cv', label: 'Descargar CV', url: PORTFOLIO_LINKS.cv };
  }

  return {
    answer,
    source: 'intent',
    cta,
  };
};

module.exports = {
  buildIntentReply,
};
