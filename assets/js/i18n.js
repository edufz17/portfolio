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
    "ui.english": "English C1",
    "ui.remote": "Online",
    "ui.oop": "OOP",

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
    "about.title": "Backend-focused developer in training",
    "about.p1":
      "I am a second-year Multi-Platform Application Development (DAM) student with hands-on experience in backend development, APIs, and web scraping with Python. I have also worked with data using Pandas and NumPy, applying the mathematical and quantitative knowledge gained through my previous engineering studies.",
    "about.p2":
      "My goal is to build a career in data engineering, particularly in data extraction, transformation, and storage using Python, SQL, and ETL pipelines. I am interested in understanding how reliable processes are built to turn data from different sources into information ready for analysis.",
    "about.p3":
      "I am currently seeking a company where I can complete my FCT work placement and further develop these skills in a professional environment. I am also open to opportunities in data analysis, automation, and Python backend development.",
    "about.card1Title": "ETL Pipelines",
    "about.card1Desc":
      "End-to-end data pipelines: extraction, transformation with Pandas, and loading into databases.",
    "about.card2Title": "Databases",
    "about.card2Desc":
      "Practical experience modeling data and working with databases in real projects.",
    "about.card3Title": "Backend & APIs",
    "about.card3Desc":
      "Services, APIs, and solid system design with Python (FastAPI) and Java (Spring Boot).",

    // Projects
    "projects.label": "Projects",
    "projects.title": "Things I've built and shipped",
    "projects.subtitle":
      "Data engineering first, then backend and web. A selection of the work I'm most proud of.",
    "projects.github": "GitHub",
    "projects.demo": "Live Demo",
    "projects.featured": "Featured project",
    "projects.p1.title": "Portfolio Web",
    "projects.p1.desc":
      "Built by directing AI coding agents for the initial scaffold, then auditing and refining the code myself: bilingual content, responsive layout, project data and contact flow.",
    "projects.p1.aiTag": "AI-agent workflow",
    "projects.p1.tailwind": "Tailwind (initial version)",
    "projects.p2.title": "MatriculasSpring",
    "projects.p2.desc":
      "Spring Boot REST API for managing school enrollment data (students and courses). Built with Java 21, Spring Boot 3/4, Spring Data JPA, Hibernate, and MySQL.",
    "projects.p3.title": "Spanish Electricity Market Analyzer",
    "projects.p3.kicker": "End-to-end data pipeline",
    "projects.p3.status": "Actively developed",
    "projects.p3.progress": "Working pipeline · architecture evolving",
    "projects.p3.desc":
      "An end-to-end ETL pipeline that extracts Spanish electricity market data from a public API, cleans and transforms it with Pandas, and loads it into PostgreSQL. It covers the full data lifecycle — extraction, validation, transformation and storage — leaving a clean, analysis-ready dataset.",
    "projects.p3.stage1Title": "Extract",
    "projects.p3.stage1Desc":
      "Pulls market data from a public electricity API.",
    "projects.p3.stage2Title": "Transform",
    "projects.p3.stage2Desc":
      "Cleans, normalises and aggregates the raw data with Pandas.",
    "projects.p3.stage3Title": "Load",
    "projects.p3.stage3Desc":
      "Stores the result in PostgreSQL, ready to query.",
    "projects.p3.result": "Analysis-ready dataset",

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
    "skills.title": "Tools & technologies I work with",
    "skills.languages": "Languages",
    "skills.frameworks": "Frameworks",
    "skills.tools": "Tools",
    "skills.other": "Other",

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
    "ui.english": "Inglés C1",
    "ui.remote": "En línea",
    "ui.oop": "POO",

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
    "about.title": "Programador en formación con foco en backend",
    "about.p1":
      "Soy estudiante de segundo curso de Desarrollo de Aplicaciones Multiplataforma (DAM), con experiencia práctica en desarrollo backend, APIs y web scraping con Python. También he trabajado con datos mediante Pandas y NumPy, aplicando conocimientos matemáticos y cuantitativos de mi formación previa en ingeniería.",
    "about.p2":
      "Mi objetivo es orientar mi carrera hacia la ingeniería de datos, especialmente en la extracción, transformación y almacenamiento de información mediante Python, SQL y pipelines ETL. Me interesa comprender cómo se construyen procesos fiables que convierten datos de distintas fuentes en información preparada para su análisis.",
    "about.p3":
      "Actualmente busco una empresa donde realizar mis prácticas FCT y seguir desarrollando estas competencias en un entorno profesional. También estoy abierto a oportunidades relacionadas con el análisis de datos, la automatización y el desarrollo backend con Python.",
    "about.card1Title": "ETL Pipelines",
    "about.card1Desc":
      "Pipelines de datos completos: extracción, transformación con Pandas y carga en PostgreSQL.",
    "about.card2Title": "Bases de datos",
    "about.card2Desc":
      "Experiencia práctica modelando datos y trabajando con bases de datos en proyectos reales.",
    "about.card3Title": "Backend y APIs",
    "about.card3Desc":
      "Servicios, APIs y diseño de sistemas sólidos con Python (FastAPI) y Java (Spring Boot).",

    // Projects
    "projects.label": "Proyectos",
    "projects.title": "Lo que he construido y publicado",
    "projects.subtitle":
      "Ingeniería de datos primero, después backend y web. Una selección de los proyectos de los que estoy más orgulloso.",
    "projects.github": "GitHub",
    "projects.demo": "Demo en vivo",
    "projects.featured": "Proyecto destacado",
    "projects.p1.title": "Portfolio Web",
    "projects.p1.desc":
      "Construido dirigiendo agentes de IA para el esqueleto inicial y, después, auditando y refinando yo mismo el código: contenido bilingüe, diseño responsive, datos de proyectos y flujo de contacto.",
    "projects.p1.aiTag": "Flujo con agentes de IA",
    "projects.p1.tailwind": "Tailwind (versión inicial)",
    "projects.p2.title": "MatriculasSpring",
    "projects.p2.desc":
      "API REST con Spring Boot para gestionar matrículas escolares (alumnos y cursos). Desarrollado con Java 21, Spring Boot 3/4, Spring Data JPA, Hibernate y MySQL.",
    "projects.p3.title": "Spanish Electricity Market Analyzer",
    "projects.p3.kicker": "Pipeline de datos end-to-end",
    "projects.p3.status": "En desarrollo activo",
    "projects.p3.progress": "Pipeline funcional · arquitectura en evolución",
    "projects.p3.desc":
      "Pipeline ETL completo que extrae datos del mercado eléctrico español desde una API pública, los limpia y transforma con Pandas y los carga en PostgreSQL. Cubre todo el ciclo del dato —extracción, validación, transformación y almacenamiento— dejando un conjunto de datos limpio y listo para analizar.",
    "projects.p3.stage1Title": "Extracción",
    "projects.p3.stage1Desc":
      "Obtiene los datos del mercado desde una API pública.",
    "projects.p3.stage2Title": "Transformación",
    "projects.p3.stage2Desc": "Limpia, normaliza y agrega los datos con Pandas.",
    "projects.p3.stage3Title": "Carga",
    "projects.p3.stage3Desc": "Guarda el resultado en PostgreSQL, listo para consultar.",
    "projects.p3.result": "Datos listos para análisis",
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
    "skills.title": "Herramientas y tecnologías con las que trabajo",
    "skills.languages": "Lenguajes",
    "skills.frameworks": "Frameworks",
    "skills.tools": "Herramientas",
    "skills.other": "Otros",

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
