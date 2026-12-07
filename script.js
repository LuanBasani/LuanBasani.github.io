const GH = 'https://github.com/LuanBasani/';

// Projetos: edite aqui. Cada texto tem versão pt e en.
const projects = [
  { repo: 'gerenciamento-estoque', kind: { pt: 'Back-End · Web', en: 'Back-End · Web' },
    desc: {
      pt: 'Sistema de controle de materiais e ativos patrimoniais para a unidade do SENAI-SP, cobrindo laboratórios, salas de aula e demais áreas.',
      en: 'Inventory and asset management system for a SENAI-SP school unit, covering labs, classrooms and other areas.' },
    tags: ['Java 21', 'Spring Boot', 'JPA', 'Thymeleaf', 'PostgreSQL'] },
  { repo: 'EcoTrack', kind: { pt: 'Mobile', en: 'Mobile' },
    desc: {
      pt: 'App de hábitos sustentáveis com lista de pendentes e concluídos, dashboard de progresso, pontuação ecológica e meta semanal.',
      en: 'Sustainable habits app with pending and completed lists, progress dashboard, eco score and weekly goal.' },
    tags: ['Flutter', 'Dart', 'Provider', 'MVC'] },
  { repo: 'Evento-Check', kind: { pt: 'Front-End', en: 'Front-End' },
    desc: {
      pt: 'Protótipo de credenciamento de eventos com validação em tempo real, lista dinâmica de confirmados, modo escuro e atalhos de teclado.',
      en: 'Event check-in prototype with real-time validation, dynamic guest list, dark mode and keyboard shortcuts.' },
    tags: ['HTML', 'CSS', 'JavaScript'] },
  { repo: 'Sistema-de-Controle-de-Quitanda', kind: { pt: 'Web · MVC', en: 'Web · MVC' },
    desc: {
      pt: 'Aplicação web em MVC para controle de estoque e vendas, documentada segundo a norma ISO/IEC/IEEE 29148:2018.',
      en: 'MVC web application for stock and sales control, documented following ISO/IEC/IEEE 29148:2018.' },
    tags: ['JavaScript', 'MVC', 'Requisitos'] },
  { repo: 'Mini-Steam-CRUD', kind: { pt: 'Terminal', en: 'CLI' },
    desc: {
      pt: 'CRUD no terminal para biblioteca de jogos e wishlist estilo Steam, com dados salvos em arquivo JSON local.',
      en: 'Terminal CRUD for a Steam-style game library and wishlist, with data stored in a local JSON file.' },
    tags: ['Python', 'JSON'] },
  { repo: 'BonVoyage', kind: { pt: 'Projeto em grupo', en: 'Team project' },
    desc: {
      pt: 'Gestão de passagens aéreas: cadastro de clientes, controle de voos e reservas, emissão de passagens e relatórios.',
      en: 'Airline ticket management: customers, flights and bookings, ticket issuing and reports.' },
    tags: ['HTML', 'Trabalho em equipe'] },
  { repo: 'LifeHub', kind: { pt: 'Projeto em grupo', en: 'Team project' },
    desc: {
      pt: 'Site estático com guia visual de descarte correto de resíduos e indicação de pontos de coleta sustentáveis.',
      en: 'Static website with a visual guide to proper waste disposal and sustainable collection points.' },
    tags: ['HTML', 'CSS', 'Trabalho em equipe'] },
];

const i18n = {
  pt: {
    nav_about: 'Sobre', nav_projects: 'Projetos', nav_skills: 'Skills', nav_edu: 'Formação', nav_contact: 'Contato',
    hero_eyebrow: 'Olá, eu sou', hero_role: 'Desenvolvedor em formação · Back-End',
    hero_lead: 'Estudante de Desenvolvimento de Sistemas no SENAI Americana. Construo aplicações com Java, Spring Boot, Flutter e JavaScript, e busco meu primeiro estágio para crescer junto a um time experiente.',
    cta_projects: 'Ver projetos', cta_contact: 'Entrar em contato', status: 'Disponível para estágio · Americana, SP',
    about_t: 'Sobre',
    about_p1: 'Sou técnico em formação em Desenvolvimento de Sistemas no SENAI Americana. Durante o curso construí projetos reais para aplicar na prática o que aprendo, de sistemas web e APIs a aplicativos mobile.',
    about_p2: 'Tenho interesse em back-end, APIs REST e arquitetura de software. Gosto de organizar o código em camadas (MVC), documentar o que faço e trabalhar em equipe com Git e GitHub.',
    f1_k: 'Foco atual', f1_v: 'Java + Spring Boot', f2_k: 'Também estudo', f2_v: 'Flutter, JavaScript, PHP',
    f3_k: 'Objetivo', f3_v: 'Primeiro estágio em desenvolvimento', f4_k: 'Local',
    proj_t: 'Projetos', proj_more: 'Ver todos os repositórios no GitHub →', code: 'Ver código →',
    skills_t: 'Tecnologias', sk_lang: 'Linguagens', sk_back: 'Back-End & Dados', sk_front: 'Front-End & Mobile',
    sk_tools: 'Ferramentas & Práticas', sk_req: 'Levantamento de requisitos',
    edu_t: 'Formação', edu_course: 'Técnico em Desenvolvimento de Sistemas', edu_now: 'em andamento',
    edu_y1: '<b>1º ano:</b> lógica de programação, redes, sistemas operacionais, HTML, fundamentos de back-end, banco de dados e levantamento de requisitos.',
    edu_y2: '<b>2º ano:</b> back-end avançado, desenvolvimento mobile, front-end e projetos completos, do planejamento à entrega.',
    contact_t: 'Contato', contact_p: 'Estou em busca do meu primeiro estágio. Vamos conversar?',
  },
  en: {
    nav_about: 'About', nav_projects: 'Projects', nav_skills: 'Skills', nav_edu: 'Education', nav_contact: 'Contact',
    hero_eyebrow: "Hi, I'm", hero_role: 'Developer in training · Back-End',
    hero_lead: "Systems Development student at SENAI Americana. I build applications with Java, Spring Boot, Flutter and JavaScript, and I'm looking for my first internship to grow alongside an experienced team.",
    cta_projects: 'View projects', cta_contact: 'Get in touch', status: 'Available for internships · Americana, SP, Brazil',
    about_t: 'About',
    about_p1: "I'm studying for a technical degree in Systems Development at SENAI Americana. During the course I've built real projects to put what I learn into practice, from web systems and APIs to mobile apps.",
    about_p2: 'I\'m interested in back-end, REST APIs and software architecture. I like organizing code in layers (MVC), documenting my work and collaborating with Git and GitHub.',
    f1_k: 'Current focus', f1_v: 'Java + Spring Boot', f2_k: 'Also learning', f2_v: 'Flutter, JavaScript, PHP',
    f3_k: 'Goal', f3_v: 'First software development internship', f4_k: 'Location',
    proj_t: 'Projects', proj_more: 'See all repositories on GitHub →', code: 'View code →',
    skills_t: 'Technologies', sk_lang: 'Languages', sk_back: 'Back-End & Data', sk_front: 'Front-End & Mobile',
    sk_tools: 'Tools & Practices', sk_req: 'Requirements analysis',
    edu_t: 'Education', edu_course: 'Technical Degree in Systems Development', edu_now: 'in progress',
    edu_y1: '<b>Year 1:</b> programming logic, networking, operating systems, HTML, back-end fundamentals, databases and requirements analysis.',
    edu_y2: '<b>Year 2:</b> advanced back-end, mobile development, front-end and full projects, from planning to delivery.',
    contact_t: 'Contact', contact_p: "I'm looking for my first internship. Let's talk?",
  },
};

let lang = localStorage.getItem('lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');

function renderProjects() {
  document.getElementById('grid').innerHTML = projects.map(p => `
    <article class="card">
      <h4>${p.repo}</h4>
      <p class="kind mono">${p.kind[lang]}</p>
      <p>${p.desc[lang]}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <a href="${GH}${p.repo}" target="_blank" rel="noopener">${i18n[lang].code}</a>
    </article>`).join('');
}

function apply() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = i18n[lang][el.dataset.i18n];
    if (v) el.innerHTML = v;
  });
  document.getElementById('lang').textContent = lang === 'pt' ? 'EN' : 'PT';
  renderProjects();
}

document.getElementById('lang').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  localStorage.setItem('lang', lang);
  apply();
});

document.getElementById('year').textContent = new Date().getFullYear();
apply();

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
