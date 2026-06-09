const { assistantAiConfig } = require('../config/assistantAi.config');

const PORTFOLIO_LINKS = {
  cv: assistantAiConfig.cvPublicPath,
  email: 'mailto:ariel.fuentesgarcia@gmail.com',
  whatsapp: 'https://api.whatsapp.com/send?phone=525532604568&text=¡Hola! Vi tu portafolio y me interesa contactarte.',
  linkedin: 'https://www.linkedin.com/in/ariel-f-78604898/',
  github: 'https://github.com/likaon1606',
  youtube: 'https://www.youtube.com/@mongolocoysqlero',
  contact: '#contact',
  skills: '#skills',
  projects: '#proyectos__fullstack',
};

const inferCta = (message = '') => {
  const text = String(message).toLowerCase();

  if (/cv|curriculum|currículum|hoja de vida|resume|descargar/.test(text)) {
    return { type: 'cv', label: 'Descargar CV', url: PORTFOLIO_LINKS.cv };
  }

  if (/contact|email|correo|whatsapp|teléfono|telefono|hablar/.test(text)) {
    return { type: 'contact', label: 'Ir a contacto', url: PORTFOLIO_LINKS.contact };
  }

  if (/linkedin/.test(text)) {
    return { type: 'linkedin', label: 'Ver LinkedIn', url: PORTFOLIO_LINKS.linkedin };
  }

  if (/github|repositorio|repo/.test(text)) {
    return { type: 'github', label: 'Ver GitHub', url: PORTFOLIO_LINKS.github };
  }

  if (/youtube|canal|mongoloco|sqlero|videos?/.test(text)) {
    return { type: 'youtube', label: 'Ver canal de YouTube', url: PORTFOLIO_LINKS.youtube };
  }

  if (/proyecto|saas|portafolio/.test(text)) {
    return { type: 'projects', label: 'Ver proyectos', url: PORTFOLIO_LINKS.projects };
  }

  if (/tecnolog|skill|habilidad|stack/.test(text)) {
    return { type: 'skills', label: 'Ver habilidades', url: PORTFOLIO_LINKS.skills };
  }

  return null;
};

module.exports = {
  PORTFOLIO_LINKS,
  inferCta,
};
