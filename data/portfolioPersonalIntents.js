/**
 * Intents por patrones para preguntas personales y conversacionales
 * que el matching por keywords no captura bien.
 */

const PERSONAL_INTENTS = [
  {
    id: 'experience_years',
    patterns: [
      /\ba[nñ]os\s+de\s+experiencia\b/i,
      /\bexperiencia\s+como\s+desarrollador\b/i,
      /\bexperiencia\s+(web|full\s*stack|profesional)\b/i,
      /\b(cuantos|cuantas|cuántos|cuántas)\s+a[nñ]os\b.*\b(experiencia|desarrollador|programador|full\s*stack|web)\b/i,
      /\b(experiencia|desarrollador|programador|full\s*stack|web)\b.*\b(cuantos|cuantas|cuántos|cuántas)\s+a[nñ]os\b/i,
      /\b(cuantos|cuantas|cuántos|cuántas)\s+a[nñ]os\s+.*\b(trabajando|programando|desarrollando)\b/i,
    ],
    answer:
      'Tiene más de 3 años de experiencia como desarrollador web y Full Stack, con trayectoria autodidacta reforzada por cursos, bootcamps y proyectos reales en ERP, CRM, TMS y SaaS.',
  },
  {
    id: 'location',
    patterns: [
      /\b(donde|dónde)\s+vives\b/i,
      /\bubicaci[oó]n\b/i,
      /\bde\s+donde\s+es\b/i,
      /\bdonde\s+esta\b/i,
      /\bdónde\s+está\b/i,
    ],
    answer:
      'Vive en San Salvador Atenco, Estado de México, México (C.P. 56314).',
  },
  {
    id: 'hobbies',
    patterns: [
      /\bpasatiempos?\b/i,
      /\bhobbies?\b/i,
      /\bque\s+te\s+gusta\s+hacer\b/i,
      /\bqué\s+te\s+gusta\s+hacer\b/i,
      /\bgustos?\s+personales\b/i,
      /\btocas?\s+la\s+guitarra\b/i,
      /\bguitarra\b/i,
      /\bnaturaleza\b/i,
      /\bareas?\s+verdes\b/i,
    ],
    answer:
      'Sus pasatiempos son leer novela histórica, tocar guitarra y caminar por áreas verdes. Ama la naturaleza y disfruta del contacto con entornos verdes.',
  },
  {
    id: 'book',
    patterns: [
      /\blibro\s+favorito\b/i,
      /\bafricanus\b/i,
      /\bque\s+libro\b/i,
      /\bqué\s+libro\b/i,
      /\bnovela\s+historica\b/i,
      /\bnovela\s+histórica\b/i,
    ],
    answer:
      'Su libro favorito es Africanus. También disfruta leer novela histórica.',
  },
  {
    id: 'learning',
    patterns: [
      /\bcomo\s+aprendi\b/i,
      /\bcómo\s+aprendí\b/i,
      /\bcomo\s+aprendiste\b/i,
      /\bautodidacta\b/i,
      /\bcomo\s+estudiaste\b/i,
      /\bcomo\s+aprendio\b/i,
      /\beloquent\b/i,
      /\budemy\b/i,
      /\bbootcamp\b/i,
    ],
    answer:
      'Aprendió programación de forma autodidacta, motivado por entender cómo funcionan las máquinas: videos, documentación, exploración y proyectos. Después reforzó con cursos en Udemy, bootcamps y libros como Eloquent JavaScript.',
  },
  {
    id: 'recommendations',
    patterns: [
      /\brecomendaci[oó]nes?\b/i,
      /\bcartas?\s+de\s+recomendaci[oó]n\b/i,
      /\breferencias?\s+laborales\b/i,
      /\baztecom\b/i,
      /\balgonova\b/i,
      /\bcameron\s+digital\b/i,
    ],
    answer:
      'Cuenta con cartas de recomendación de AZTECOM, ALGONOVA y CAMERON DIGITAL. La relación con Cameron Digital concluye el 30 de junio de 2026 y la carta se entregará en esa fecha.',
  },
  {
    id: 'medical',
    patterns: [
      /\bequipo\s+m[eé]dico\b/i,
      /\brayos?\s*x\b/i,
      /\bultrasonido\b/i,
      /\bimagenolog[ií]a\b/i,
      /\breparaci[oó]n\s+m[eé]dica\b/i,
    ],
    answer:
      'Además de programación, tiene conocimiento en reparación de equipo médico: rayos X, ultrasonido e imagenología en general.',
  },
  {
    id: 'linux_project',
    patterns: [
      /\bproyecto\s+personal\b/i,
      /\basistente\s+en\s+linux\b/i,
      /\bpc\s+vieja\b/i,
      /\botro\s+yo\b/i,
      /\bservidor\s+linux\b/i,
    ],
    answer:
      'Su proyecto personal actual en desarrollo es un agente de IA en una PC con Linux como servidor. La idea es conectarlo a su equipo principal para mayor velocidad y acceso externo sin depender de pagos por servicios. Es complejo porque requiere conocimiento de hardware y software.',
  },
  {
    id: 'fullstack_projects',
    patterns: [
      /\b(cuantos|cuantas|cuántos|cuántas)\s+proy\w*\s+full\s*stack\b/i,
      /\bfull\s*stack\b.*\b(cuantos|cuantas|cuántos|cuántas|hecho|hecha|desarrollado|desarrollada|tiene|haz|has)\b/i,
      /\b(cuantos|cuantas|cuántos|cuántas)\s+proy\w*\b.*\bfull\s*stack\b/i,
      /\bproy\w*\s+full\s*stack\b.*\b(cuantos|hecho|desarrollado|haz|has)\b/i,
    ],
    answer:
      'En su portafolio público muestra 3 proyectos Full Stack: ArcPoint, Gestor de Inventarios y Dashify. Sin embargo, ha hecho muchos más proyectos destacados — ERP, CRM, TMS, aplicaciones web y más de 100 sitios — de los que solo una selección aparece en el portafolio. Puede mostrar estos y otros proyectos con más detalle durante una entrevista.',
  },
  {
    id: 'volume',
    patterns: [
      /\b100\s+sitios\b/i,
      /\bm[aá]s\s+de\s+100\b/i,
      /\bcuantos\s+sitios\b/i,
      /\bcuántos\s+sitios\b/i,
      /\bcuantos\s+proy\w*\b/i,
      /\bcuántos\s+proy\w*\b/i,
      /\bportafolio\s+completo\b/i,
    ],
    answer:
      'Ha creado más de 100 sitios web, varias aplicaciones web y múltiples ERP, CRM y TMS. El portafolio muestra solo una selección representativa de su trabajo.',
  },
  {
    id: 'commitment',
    patterns: [
      /\b3\s+empresas\b/i,
      /\btres\s+empresas\b/i,
      /\bcomprometido\b/i,
      /\btrabajar\s+para\s+varias\b/i,
    ],
    answer:
      'Es muy comprometido: ha llegado a laborar para 3 empresas al mismo tiempo y en todas ha cumplido con los proyectos asignados.',
  },
  {
    id: 'youtube',
    patterns: [
      /\byoutube\b/i,
      /\bcanal\s+de\s+youtube\b/i,
      /\bcanal\s+backend\b/i,
      /\bmongoloco\b/i,
      /\bsqlero\b/i,
      /\btienes\s+canal\b/i,
      /\btiene\s+canal\b/i,
      /\bvideos?\s+de\s+backend\b/i,
    ],
    answer:
      'Sí. Tiene un canal de YouTube dedicado al Backend: Mongoloco y SQLero — https://www.youtube.com/@mongolocoysqlero',
  },
  {
    id: 'mother_language',
    patterns: [
      /\blenguaje\s+madre\b/i,
      /\blenguaje\s+principal\b/i,
      /\bjavascript\s+es\b/i,
    ],
    answer: 'Su lenguaje madre en programación es JavaScript.',
  },
  {
    id: 'english',
    patterns: [
      /\bingles\b/i,
      /\benglish\b/i,
      /\bnivel\s+de\s+ingles\b/i,
      /\bhablas\s+ingles\b/i,
      /\bhabla\s+ingles\b/i,
      /\bdominas\s+ingles\b/i,
      /\ba2\b/i,
    ],
    answer: 'Su nivel de inglés es A2.',
  },
];

const normalize = (text = '') =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const matchPersonalIntent = (message = '') => {
  const normalized = normalize(message);

  if (!normalized) {
    return null;
  }

  for (const intent of PERSONAL_INTENTS) {
    const matched = intent.patterns.some((pattern) => pattern.test(normalized) || pattern.test(message));
    if (matched) {
      return intent;
    }
  }

  return null;
};

module.exports = {
  PERSONAL_INTENTS,
  matchPersonalIntent,
};
