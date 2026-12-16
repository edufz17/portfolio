/**
 * Bilingual content dictionary (EN / ES)
 * Switch language with setLanguage('en' | 'es') — no page reload.
 */
const translations = {
  en: {
    "ui.skip": "Skip to content",
    "ui.main": "Main navigation",
    "ui.mobile": "Mobile navigation",
    "ui.language": "Language",
    "ui.menu": "Menu",
    "ui.email": "Email",
    "ui.period": "2025 — Present",
    "ui.remote": "Online",

    // Nav
    "nav.home": "Home",
    "nav.brand": "Home · Eduardo Fernández Zarza",
    "pager.label": "Browse sections",
    "pager.previous": "Previous",
    "pager.next": "Next",
    "pager.return": "Return to",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.certificates": "Certificates",
    "nav.skills": "Skills",
    "nav.education": "Education",
    "nav.contact": "Contact",

    // Hero
    "hero.badge":
      "Available for Internships · 2nd-Year Multiplatform Application Development Student",
    "hero.greeting": "Hi, I'm",
    "hero.title": "DAM Student | Python & Data Engineering",
    "hero.tagline":
      "I am seeking an FCT work placement where I can develop my data engineering skills by working with Python, APIs, ETL pipelines, and databases.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaResume": "Download Resume",
    "hero.statProjects": "Projects",
    "hero.statCerts": "Key Certs",
    "hero.statCuriosity": "Curiosity",

    // About
    "about.label": "About me",
    "about.title": "Python Developer · Data Engineering and Backend Development",
    "about.p1":
      "I’m in my second year of Multiplatform Application Development (DAM), with a particular interest in data engineering and backend development with Python. My earlier studies in mechanical engineering gave me a solid foundation in mathematics and an analytical mindset.",
    "about.p2":
      "I want to build systems that cover the entire data lifecycle, from extracting and transforming data to making it available through APIs. I enjoy figuring out how these systems work and designing efficient, maintainable and reproducible solutions.",
    "about.p3":
      "I’m looking for an internship (FCT) starting in February 2027, ideally with a data engineering or Python backend team where I can contribute and grow as a developer.",
    "about.card1Title": "ETL Pipelines",
    "about.card1Desc":
      "End-to-end data pipelines: extraction, transformation with Pandas, and loading into databases.",
    "about.card2Title": "Databases",
    "about.card2Desc":
      "Practical experience modeling data and working with databases in real projects.",
    "about.card3Title": "Backend & APIs",
    "about.card3Desc":
      "Building REST APIs in Python to expose data, integrate services and authenticate users.",

    // Projects
    "projects.label": "Projects",
    "projects.title": "Things I've built and shipped",
    "projects.subtitle":
      "I use Python to collect and validate electricity prices in Spain. I’m now building a backend with FastAPI to query historical prices.",
    "projects.github": "GitHub",
    "projects.demo": "Live Demo",
    "projects.featured": "Featured project",
    "projects.p1.title": "Portfolio Web",
    "projects.p1.desc":
      "Built by directing AI coding agents for the initial scaffold, then auditing and refining the code myself: bilingual content, responsive layout, project data and contact flow.",
    "projects.p1.aiTag": "AI-agent workflow",
    "projects.p1.tailwind": "Tailwind (initial version)",
    "projects.p3.title": "PipelineETL · Electricity prices in Spain",
    "projects.p3.kicker": "Historical price updates",
    "projects.p3.status": "ETL operational",
    "projects.p3.progress": "Next step · Build Streamlit dashboards using the API.",
    "projects.p3.desc":
      "I built a Python pipeline to keep a history of electricity prices from Red Eléctrica de España (REE). I can rerun any date range to correct prices or fill gaps without creating duplicate records.",
    "projects.p3.backendTitle": "FastAPI backend · In development",
    "projects.p3.backend":
      "I’m building an API to serve the prices stored by the pipeline. I’ve implemented user lookup in PostgreSQL, password verification against stored hashes and JWT issuance with a user role and configurable expiration.",
    "projects.p3.stage1Title": "Extract",
    "projects.p3.stage1Desc":
      "Fetches prices from the REE API for a given date range.",
    "projects.p3.stage2Title": "Transform",
    "projects.p3.stage2Desc":
      "Uses pandas to convert timestamps to UTC and discard rows with invalid dates or prices.",
    "projects.p3.stage3Title": "Load",
    "projects.p3.stage3Desc":
      "Inserts or updates prices in PostgreSQL using the indicator and timestamp as a unique key.",
    "projects.p3.result": "An audit table records the status, duration, row count and errors for each run.",

    // Certificates
    "certs.label": "Certificates",
    "certs.title": "Credentials & continuous learning",
    "certs.subtitle": "Highlighted achievements and additional online courses.",
    "certs.featured": "Featured",
    "certs.view": "View certificate",
    "certs.other": "Other certificates",
    "certs.stanford.title": "Stanford Code in Place",
    "certs.stanford.issuer": "Stanford University",
    "certs.stanford.desc":
      "Intensive introductory programming course covering Python fundamentals, problem-solving, and computational thinking.",
    "certs.backend.title": "Backend Development with Python & FastAPI",
    "certs.backend.issuer": "Online Course / Platform",
    "certs.backend.desc":
      "Certificate focused on building robust REST APIs with Python and FastAPI, including authentication, databases, and modern backend practices.",
    "certs.cambridge.title": "Cambridge C1 English",
    "certs.cambridge.issuer": "Cambridge Assessment English",
    "certs.cambridge.desc":
      "Advanced English proficiency certification (C1 level) — strong reading, writing, listening, and speaking skills for professional contexts.",
    "certs.pythonBackend.title": "Backend with Python & FastAPI",
    "certs.pythonBackend.issuer": "Online Platform",
    "certs.pythonBackend.desc":
      "Building scalable REST APIs with Python, FastAPI, automatic validation, interactive docs, and deployment.",
    "certs.o1.title": "Java Programming",
    "certs.sql.title": "SQL & Databases",
    "certs.o3.title": "Git & GitHub Essentials",

    // Skills
    "skills.label": "Skills",
    "skills.title": "Technical skills",
    "skills.languages": "Languages",
    "skills.dataEngineering": "Data engineering",
    "skills.etl": "ETL pipelines",
    "skills.validation": "Data validation",
    "skills.apiConsumption": "API consumption",
    "skills.databases": "Databases",
    "skills.modeling": "Relational modeling",
    "skills.backend": "Backend & APIs",
    "skills.rest": "REST APIs",
    "skills.jwt": "JWT authentication",
    "skills.tools": "Tools",

    // Education
    "edu.label": "Education",
    "edu.title": "Training & academic path",
    "edu.current": "Current",
    "edu.dam.title":
      "Higher Vocational Training — Multiplatform Application Development (DAM)",
    "edu.dam.school": "Vocational Training Center",
    "edu.dam.desc":
      "Design, development, and maintenance of multiplatform applications with robust databases.",
    "edu.mechanical.title": "Mechanical Engineering",
    "edu.mechanical.school": "University of Castilla-La Mancha (UCLM)",
    "edu.mechanical.desc":
      "Although I did not complete the degree, my years studying engineering helped me develop strong analytical skills and complex problem-solving abilities.",

    // Contact
    "contact.label": "Contact",
    "contact.title": "Let's build something together",
    "contact.subtitle":
      "I'm open to internships, junior roles, collaborations, and interesting projects. Send a message or reach out on social media.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.namePh": "Your name",
    "contact.emailPh": "you@example.com",
    "contact.messagePh": "How can I help?",
    "contact.send": "Send message",
    "contact.success":
      "Thanks! Your message is ready to send via your email client.",
    "contact.note":
      "Opens your email client with the message pre-filled (mailto). For production, connect Formspree or a backend.",
    "contact.errName": "Please enter your name.",
    "contact.errEmail": "Please enter a valid email.",
    "contact.errMessage": "Please write a short message.",

    // Footer
    "footer.rights": "All rights reserved.",
    "footer.langNote": "This site is available in English and Spanish.",
  },

  es: {
    "ui.skip": "Saltar al contenido",
    "ui.main": "Navegación principal",
    "ui.mobile": "Navegación móvil",
    "ui.language": "Idioma",
    "ui.menu": "Menú",
    "ui.email": "Correo electrónico",
    "ui.period": "2025 — Actualidad",
    "ui.remote": "En línea",

    // Nav
    "nav.home": "Inicio",
    "nav.brand": "Inicio · Eduardo Fernández Zarza",
    "pager.label": "Navegación entre secciones",
    "pager.previous": "Anterior",
    "pager.next": "Siguiente",
    "pager.return": "Volver a",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.certificates": "Certificados",
    "nav.skills": "Habilidades",
    "nav.education": "Formación",
    "nav.contact": "Contacto",

    // Hero
    "hero.badge": "Disponible para prácticas FCT · Estudiante de 2.º de DAM",
    "hero.greeting": "Hola, soy",
    "hero.title": "Estudiante de FP DAM | Python y Data Engineering",
    "hero.tagline":
      "Busco una oportunidad de prácticas FCT donde desarrollar mis conocimientos de ingeniería de datos, trabajando con Python, APIs, pipelines ETL y bases de datos.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaResume": "Descargar CV",
    "hero.statProjects": "Proyectos",
    "hero.statCerts": "Cert. clave",
    "hero.statCuriosity": "Curiosidad",

    // About
    "about.label": "Sobre mí",
    "about.title": "Desarrollador Python · Ingeniería de datos y backend",
    "about.p1":
      "Estudio segundo de Desarrollo de Aplicaciones Multiplataforma (DAM), con especial interés en la ingeniería de datos y el desarrollo backend con Python. Mi formación previa en ingeniería mecánica me ha aportado una base matemática y una mentalidad analítica.",
    "about.p2":
      "Me interesa construir sistemas que abarquen todo el ciclo de los datos, desde su extracción y transformación hasta su exposición mediante APIs. Disfruto entendiendo cómo funcionan estos sistemas y diseñando soluciones eficientes, mantenibles y reproducibles.",
    "about.p3":
      "Actualmente busco realizar mis prácticas (FCT) a partir de febrero de 2027, preferentemente en un equipo de ingeniería de datos o desarrollo backend con Python donde pueda contribuir y seguir creciendo.",
    "about.card1Title": "ETL Pipelines",
    "about.card1Desc":
      "Pipelines de datos completos: extracción, transformación con Pandas y carga en PostgreSQL.",
    "about.card2Title": "Bases de datos",
    "about.card2Desc":
      "Experiencia práctica modelando datos y trabajando con bases de datos en proyectos reales.",
    "about.card3Title": "Backend y APIs",
    "about.card3Desc":
      "Desarrollo de APIs REST con Python para exponer datos, integrar servicios y autenticar usuarios.",

    // Projects
    "projects.label": "Proyectos",
    "projects.title": "Lo que he construido y publicado",
    "projects.subtitle":
      "Con Python recopilo y valido los precios de la electricidad en España. Ahora estoy desarrollando un backend con FastAPI para consultar el histórico.",
    "projects.github": "GitHub",
    "projects.demo": "Demo en vivo",
    "projects.featured": "Proyecto destacado",
    "projects.p1.title": "Portfolio Web",
    "projects.p1.desc":
      "Construido dirigiendo agentes de IA para el esqueleto inicial y, después, auditando y refinando yo mismo el código: contenido bilingüe, diseño responsive, datos de proyectos y flujo de contacto.",
    "projects.p1.aiTag": "Flujo con agentes de IA",
    "projects.p1.tailwind": "Tailwind (versión inicial)",
    "projects.p3.title": "PipelineETL · Precios de la electricidad en España",
    "projects.p3.kicker": "Actualización de precios históricos",
    "projects.p3.status": "ETL operativo",
    "projects.p3.progress": "Próximo paso · Crear dashboards en Streamlit con los datos de la API.",
    "projects.p3.desc":
      "Desarrollé un pipeline en Python para mantener un histórico de precios de la electricidad de Red Eléctrica de España (REE). Puedo volver a procesar cualquier intervalo de fechas para corregir precios o completar datos sin duplicar registros.",
    "projects.p3.backendTitle": "Backend con FastAPI · En desarrollo",
    "projects.p3.backend":
      "Estoy desarrollando una API para consultar los precios que guarda el pipeline. Ya he implementado la búsqueda de usuarios en PostgreSQL, la verificación de contraseñas mediante hashes y la emisión de tokens JWT con rol y caducidad configurable.",
    "projects.p3.stage1Title": "Extracción",
    "projects.p3.stage1Desc":
      "Consulta los precios en la API de REE por rango de fechas.",
    "projects.p3.stage2Title": "Transformación",
    "projects.p3.stage2Desc": "Convierte las marcas de tiempo a UTC con pandas y descarta filas sin fecha o precio válidos.",
    "projects.p3.stage3Title": "Carga",
    "projects.p3.stage3Desc": "Inserta o actualiza precios en PostgreSQL con una clave única por indicador y marca de tiempo.",
    "projects.p3.result": "Una tabla de auditoría registra el estado, la duración, las filas procesadas y los errores de cada ejecución.",
    // Certificates
    "certs.label": "Certificados",
    "certs.title": "Credenciales y aprendizaje continuo",
    "certs.subtitle": "Logros destacados y cursos online adicionales.",
    "certs.featured": "Destacado",
    "certs.view": "Ver certificado",
    "certs.other": "Otros certificados",
    "certs.stanford.title": "Stanford Code in Place",
    "certs.stanford.issuer": "Universidad de Stanford",
    "certs.stanford.desc":
      "Curso intensivo de introducción a la programación: fundamentos de Python, resolución de problemas y pensamiento computacional.",
    "certs.cambridge.title": "Cambridge C1 English",
    "certs.cambridge.issuer": "Cambridge Assessment English",
    "certs.cambridge.desc":
      "Certificación de inglés avanzado (nivel C1) — lectura, escritura, comprensión oral y expresión oral para contextos profesionales.",
    "certs.pythonBackend.title": "Backend con Python y FastAPI",
    "certs.pythonBackend.issuer": "Plataforma Online",
    "certs.pythonBackend.desc":
      "Desarrollo de APIs REST escalables con Python, FastAPI, validación automática, documentación interactiva y despliegue.",
    "certs.o1.title": "Java Programming",
    "certs.sql.title": "SQL y Bases de Datos",
    "certs.o3.title": "Git & GitHub Essentials",

    // Skills
    "skills.label": "Habilidades",
    "skills.title": "Competencias técnicas",
    "skills.languages": "Lenguajes",
    "skills.dataEngineering": "Ingeniería de datos",
    "skills.etl": "Pipelines ETL",
    "skills.validation": "Validación de datos",
    "skills.apiConsumption": "Consumo de APIs",
    "skills.databases": "Bases de datos",
    "skills.modeling": "Modelado relacional",
    "skills.backend": "Backend y APIs",
    "skills.rest": "APIs REST",
    "skills.jwt": "Autenticación JWT",
    "skills.tools": "Herramientas",

    // Education
    "edu.label": "Formación",
    "edu.title": "Formación y trayectoria académica",
    "edu.current": "Actual",
    "edu.dam.title":
      "Ciclo Formativo de Grado Superior — Desarrollo de Aplicaciones Multiplataforma (DAM)",
    "edu.dam.school": "Centro de Formación Profesional",
    "edu.dam.desc":
      "Diseño, desarrollo y mantenimiento de aplicaciones multiplataforma con bases de datos sólidas.",
    "edu.mechanical.title": "Ingeniería Mecánica",
    "edu.mechanical.school": "Universidad de Castilla-La Mancha (UCLM)",
    "edu.mechanical.desc":
      "A pesar de no haber acabado en un título, mis años estudiando ingeniería me ayudaron a desarrollar una gran capacidad analítica y resolución de problemas complejos.",

    // Contact
    "contact.label": "Contacto",
    "contact.title": "Construyamos algo juntos",
    "contact.subtitle":
      "Estoy abierto a prácticas, puestos junior, colaboraciones y proyectos interesantes. Escríbeme o contáctame en redes.",
    "contact.name": "Nombre",
    "contact.email": "Correo",
    "contact.message": "Mensaje",
    "contact.namePh": "Tu nombre",
    "contact.emailPh": "tu@email.com",
    "contact.messagePh": "¿En qué puedo ayudarte?",
    "contact.send": "Enviar mensaje",
    "contact.success":
      "¡Gracias! Tu mensaje está listo para enviarse con tu cliente de correo.",
    "contact.note":
      "Abre tu cliente de correo con el mensaje precargado (mailto). En producción, conecta Formspree o un backend.",
    "contact.errName": "Por favor, introduce tu nombre.",
    "contact.errEmail": "Por favor, introduce un email válido.",
    "contact.errMessage": "Por favor, escribe un mensaje breve.",

    // Footer
    "footer.rights": "Todos los derechos reservados.",
    "footer.langNote": "Este sitio está disponible en inglés y español.",
  },
};

const LANG_STORAGE_KEY = "portfolio-lang";

function setLanguage(lang, remember = true) {
  lang = lang === "es" ? "es" : "en";
  const resume = document.querySelector("[data-resume]");
  if (resume) {
    const suffix = lang.toUpperCase();
    resume.href = `assets/documents/CV_Eduardo_${suffix}.pdf`;
    resume.download = `CV_Eduardo_Fernandez_Zarza_${suffix}.pdf`;
  }

  const strings = translations[lang];
  document.documentElement.lang = lang;
  const url = new URL(location.href);
  if (remember) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // The page links below also carry the selected language.
    }
    url.searchParams.set("lang", lang);
    try {
      history.replaceState(history.state, "", url.href);
    } catch {
      // Some local-file previews disallow URL changes.
    }
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-label]").forEach((element) => {
    element.setAttribute("aria-label", strings[element.dataset.i18nLabel]);
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });

  document.querySelectorAll("a[data-page-link]").forEach((link) => {
    link.search = "?lang=" + lang;
  });

  const page = document.body.dataset.page;
  const label = page === "home" ? null : strings["nav." + page];
  const homeTitle = lang === "es" ? "Desarrollador Multiplataforma" : "Multiplatform Developer";
  document.title = label ? label + " | Eduardo Fernández Zarza" : "Eduardo Fernández Zarza | " + homeTitle;
  const description = document.querySelector('meta[name="description"]');
  description.content = strings[description.dataset.i18nContent];
}

function syncPageLanguage() {
  const requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "es") {
    setLanguage(requested, false);
    return;
  }
  let saved;
  try {
    saved = localStorage.getItem(LANG_STORAGE_KEY);
  } catch {
    // Use the browser language if there is no access to saved preferences.
  }
  const preferred = (navigator.language || "en").slice(0, 2).toLowerCase();
  setLanguage(saved === "es" || saved === "en" ? saved : preferred, false);
}

function initI18n() {
  syncPageLanguage();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) syncPageLanguage();
  });
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  document.querySelector(".lang-toggle").hidden = false;
}

window.portfolioI18n = { setLanguage, initI18n, translations };
