const PORTFOLIO_FAQ = [
  {
    id: 'who',
    keywords: ['quien es', 'quién es', 'quien eres', 'presentacion', 'presentación', 'ariel fuentes', 'ariel'],
    answer:
      'Ariel Fuentes García es Desarrollador Full Stack mexicano especializado en Backend y construcción de productos de negocio reales (ERP, CRM, TMS y SaaS), con más de 3 años de experiencia en JavaScript, Node.js, React, APIs REST, plataformas multiusuario e integración de IA.',
  },
  {
    id: 'tech',
    keywords: ['tecnolog', 'tech stack', 'stack tecnolog', 'domina', 'habilidad', 'skills', 'lenguaje'],
    answer:
      'Domina JavaScript, Node.js, Express, React, React Native, Expo, TypeScript (básico), MySQL, MongoDB, Supabase, JWT, LangChain, Groq, AWS, Git, WordPress, PHP, Sass, Bootstrap y TailwindCSS.',
  },
  {
    id: 'projects',
    keywords: ['proyecto', 'proyetos', 'portfolio', 'portafolio', 'desarrollado', 'trabajo', 'full stack'],
    answer:
      'En su portafolio público muestra 3 proyectos Full Stack: ArcPoint, Gestor de Inventarios y Dashify. Sin embargo, ha hecho muchos más proyectos destacados — ERP, CRM, TMS, APIs REST, apps web y más de 100 sitios — de los que solo una selección aparece aquí. Puede mostrar estos y otros proyectos con más detalle durante una entrevista.',
  },
  {
    id: 'ai',
    keywords: ['inteligencia artificial', ' ia ', 'langchain', 'groq', 'agente'],
    answer:
      'Sí tiene experiencia con IA: integra LangChain, Groq y agentes de IA para automatización de procesos, asistencia conversacional y optimización de flujos en productos reales.',
  },
  {
    id: 'backend',
    keywords: ['backend', 'back-end', 'api rest', 'servidor', 'express', 'node'],
    answer:
      'Experiencia sólida en backend: Node.js, Express, APIs REST, JWT, MySQL, MongoDB, Supabase, arquitectura MVC, Swagger y despliegue en AWS.',
  },
  {
    id: 'contact',
    keywords: ['contact', 'contacto', 'email', 'correo', 'whatsapp', 'telefono', 'teléfono', 'hablar'],
    answer:
      'Puedes contactarlo por email a ariel.fuentesgarcia@gmail.com, WhatsApp +52 55 3260 4568, LinkedIn o el formulario de contacto del portafolio.',
  },
  {
    id: 'cv',
    keywords: ['cv', 'curriculum', 'currículum', 'hoja de vida', 'resume', 'descargar'],
    answer:
      'Su CV está disponible para descarga en el portafolio. Usa el botón de descarga del asistente o la ruta pública del sitio.',
  },
  {
    id: 'saas',
    keywords: ['que saas', 'saas ha', 'sus saas', 'saas', 'software as a service', 'plataforma'],
    answer:
      'Ha desarrollado SaaS como Gestor de Inventarios (panel React + API REST), Dashify (dashboards desde Excel) y ArcPoint (gestión de tiro con arco).',
  },
];

const DEFAULT_REPLY =
  'Puedo contarte sobre Ariel: experiencia, tecnologías, proyectos, SaaS, IA, pasatiempos, formación, recomendaciones, contacto o CV. ¿Qué te gustaría saber?';

const normalize = (text = '') =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const PROJECT_CONTEXT_WORDS =
  /(desafiante|desafio|difícil|dificil|complejo|complicado|retador|exigente|relevante|importante|actual|desarrollando|tecnolog|stack|cuantos|cuantas)/i;

const scoreFaqMatch = (message, entry) => {
  const normalized = normalize(message);
  let score = 0;

  if (entry.id === 'projects' && PROJECT_CONTEXT_WORDS.test(normalized)) {
    return 0;
  }

  entry.keywords.forEach((keyword) => {
    const key = normalize(keyword);
    if (!normalized.includes(key)) {
      return;
    }

    let points = key.length > 6 ? 3 : 2;

    if (entry.id === 'projects' && (key === 'full stack' || key === 'proyecto' || key === 'proyetos')) {
      points += 2;
    }

    score += points;
  });

  return score;
};

const findPortfolioAnswer = (message) => {
  let best = null;
  let bestScore = 0;

  PORTFOLIO_FAQ.forEach((entry) => {
    const score = scoreFaqMatch(message, entry);
    if (score >= bestScore && score > 0) {
      bestScore = score;
      best = entry;
    }
  });

  if (!best || bestScore < 2) {
    return DEFAULT_REPLY;
  }

  return best.answer;
};

const findPortfolioFaqEntry = (message) => {
  let best = null;
  let bestScore = 0;

  PORTFOLIO_FAQ.forEach((entry) => {
    const score = scoreFaqMatch(message, entry);
    if (score >= bestScore && score > 0) {
      bestScore = score;
      best = entry;
    }
  });

  return bestScore >= 2 ? best : null;
};

module.exports = {
  PORTFOLIO_FAQ,
  DEFAULT_REPLY,
  findPortfolioAnswer,
  findPortfolioFaqEntry,
};
