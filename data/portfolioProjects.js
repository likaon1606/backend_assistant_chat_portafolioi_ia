const normalize = (text = '') =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const PORTFOLIO_PROJECTS = [
  {
    id: 'inventarios',
    aliases: ['gestor de inventarios', 'inventarios', 'inventory', 'saas inventario', 'ci wolf'],
    title: 'Gestor de Inventarios',
    type: 'SaaS Full Stack',
    backend: 'Express, JWT, bcryptjs, multer, mysql2, SQL, MVC, API REST, Swagger',
    frontend: 'React, Vite, Axios, React Router, Recharts, jsPDF, jsPDF-AutoTable, Bootstrap',
    ia: 'LangChain, Groq, asistente de IA para planes, servicios y módulos del SaaS',
    note: 'Proyecto personal más relevante. SaaS empresarial con IA de ayuda integrada.',
  },
  {
    id: 'arcpoint',
    aliases: ['arcpoint', 'arco', 'tiro con arco', 'arqueria'],
    title: 'ArcPoint',
    type: 'Full Stack',
    backend: 'Node.js, Express, MySQL, consultas SQL',
    frontend: 'Handlebars',
    ia: null,
    note: 'Sistema de tiro con arco. Demo en entrevista.',
  },
  {
    id: 'dashify',
    aliases: ['dashify', 'dashboard', 'excel'],
    title: 'Dashify',
    type: 'SaaS Full Stack',
    backend: 'Node, Express, multer, XLSX, dotenv, CORS, mysql2, SQL, MVC',
    frontend: 'React, Vite, Axios, React Router, Recharts, Bootstrap',
    ia: null,
    note: 'SaaS para automatizar dashboards desde Excel. Demo en entrevista.',
  },
];

const formatProjectAnswer = (project) => {
  const parts = [
    `${project.title} (${project.type}):`,
    `BackEnd: ${project.backend}.`,
    `FrontEnd: ${project.frontend}.`,
  ];

  if (project.ia) {
    parts.push(`IA: ${project.ia}.`);
  }

  if (project.note) {
    parts.push(project.note);
  }

  return parts.join(' ');
};

const findPortfolioProject = (message = '') => {
  const normalized = normalize(message);

  if (!normalized) {
    return null;
  }

  let best = null;
  let bestScore = 0;

  PORTFOLIO_PROJECTS.forEach((project) => {
    project.aliases.forEach((alias) => {
      const key = normalize(alias);
      if (!normalized.includes(key)) {
        return;
      }

      const score = key.length;
      if (score >= bestScore) {
        bestScore = score;
        best = project;
      }
    });
  });

  return best;
};

const buildProjectTechReply = (message = '') => {
  const project = findPortfolioProject(message);

  if (!project) {
    return null;
  }

  return {
    answer: formatProjectAnswer(project),
    projectId: project.id,
  };
};

const INTERVIEW_DEMO_NOTE =
  ' Puede mostrar estos y otros proyectos con más detalle durante una entrevista.';

const MOST_RELEVANT_PROJECT_ANSWER =
  'Su proyecto personal más relevante es el SaaS Gestor de Inventarios: un sistema empresarial de inventarios con asistente de IA integrado para ayuda sobre planes, servicios y módulos. ' +
  'Tecnologías: BackEnd con Express, JWT, bcryptjs, multer, mysql2, SQL y MVC; FrontEnd con React, Vite, Axios, React Router, Recharts, jsPDF, jsPDF-AutoTable y Bootstrap; IA con LangChain y Groq.' +
  INTERVIEW_DEMO_NOTE;

const CURRENT_PROJECT_ANSWER =
  'Su proyecto personal actual en desarrollo es un agente de IA en una PC con Linux como servidor. La idea es conectarlo a su equipo principal para mayor velocidad y acceso externo sin depender de pagos por servicios. ' +
  'Es complejo porque requiere conocimiento de hardware y software: servidor Linux, integración entre equipos, IA y entrenamiento personalizado.';

module.exports = {
  PORTFOLIO_PROJECTS,
  findPortfolioProject,
  buildProjectTechReply,
  INTERVIEW_DEMO_NOTE,
  MOST_RELEVANT_PROJECT_ANSWER,
  CURRENT_PROJECT_ANSWER,
  formatProjectAnswer,
};
