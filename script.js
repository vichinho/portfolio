const copy = {
  es: {
    navWork: 'Proyectos', navAbout: 'Sobre mí', navContact: 'Contacto', availability: 'Disponible para oportunidades · 2026', role: 'Analista Programador · Estudiante de Ingeniería en Informática', heroTitle: 'Desarrollo software<br /><em>que resuelve.</em>', heroText: 'Transformo ideas en experiencias web funcionales, claras y cuidadas hasta en el último detalle.', explore: 'Explorar proyectos', workLabel: 'Selección de trabajo', workNote: 'Una selección de proyectos personales y colaborativos.', rednorte: 'Entorno Docker', pix: 'Aplicación TypeScript', dosimeters: 'Sistema Java', tracker: 'Finanzas para freelancers', aboutLabel: 'Un poco sobre mí', aboutTitle: 'Pensamiento técnico.<br /><em>Mejora continua.</em>', aboutText: 'Soy Vicente Carrasco, Analista Programador y estudiante de Ingeniería en Informática. Me interesa crear software útil, bien estructurado y fácil de usar; siempre con ganas de aprender una herramienta nueva.', cv: 'Ver currículum', stackLabel: 'Tecnologías', stackNote: 'Herramientas que uso y continúo explorando.', contactLabel: '¿Tienes una idea?', contactTitle: 'Conversemos<span>↗</span>'
  },
  en: {
    navWork: 'Projects', navAbout: 'About', navContact: 'Contact', availability: 'Open to opportunities · 2026', role: 'Programmer Analyst · Computer Engineering Student', heroTitle: 'I build software<br /><em>that solves.</em>', heroText: 'I turn ideas into functional, clear web experiences, crafted down to the last detail.', explore: 'Explore projects', workLabel: 'Selected work', workNote: 'A selection of personal and collaborative projects.', rednorte: 'Docker environment', pix: 'TypeScript application', dosimeters: 'Java system', tracker: 'Finances for freelancers', aboutLabel: 'A little about me', aboutTitle: 'Technical mindset.<br /><em>Continuous growth.</em>', aboutText: 'I am Vicente Carrasco, a Programmer Analyst and Computer Engineering student. I enjoy creating useful, well-structured and easy-to-use software, always keen to learn a new tool.', cv: 'View résumé', stackLabel: 'Technologies', stackNote: 'Tools I use and keep exploring.', contactLabel: 'Have an idea?', contactTitle: 'Let’s talk<span>↗</span>'
  }
};

const languageButton = document.querySelector('.language');
function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => { element.innerHTML = copy[language][element.dataset.i18n]; });
  languageButton.innerHTML = language === 'es' ? 'ES <i>/</i> EN' : 'ES <i>/</i> <b>EN</b>';
  localStorage.setItem('portfolio-language', language);
}
setLanguage(localStorage.getItem('portfolio-language') || 'es');
languageButton.addEventListener('click', () => setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es'));

const themeButton = document.querySelector('.theme-toggle');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('portfolio-theme', theme);
}
setTheme(localStorage.getItem('portfolio-theme') || 'dark');
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
