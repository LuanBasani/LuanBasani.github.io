const GH = 'https://github.com/LuanBasani/';

// Layout compartilhado (fundo, menu e rodapé) injetado em todas as páginas
const pages = [
  ['index.html', 'nav_home'], ['sobre.html', 'nav_about'],
  ['projetos.html', 'nav_projects'], ['contato.html', 'nav_contact'],
];
const here = location.pathname.split('/').pop() || 'index.html';
document.body.insertAdjacentHTML('afterbegin', `
  <div class="progress" id="progress"></div>
  <div class="bg" aria-hidden="true"><i class="orb o1"></i><i class="orb o2"></i><i class="grid-bg"></i></div>
  <header class="nav">
    <a href="index.html" class="logo"><b>E</b>nzo<span>.dev</span></a>
    <nav>${pages.map(([h, k]) => `<a href="${h}" data-i18n="${k}"${h === here ? ' class="on" aria-current="page"' : ''}></a>`).join('')}</nav>
    <button id="lang" class="lang" aria-label="Alternar idioma / Switch language">EN</button>
  </header>`);
document.body.insertAdjacentHTML('beforeend',
  `<footer>© <span id="year"></span> Enzo Luan Basani · <span data-i18n="footer_made"></span></footer>`);

// Projetos: edite aqui. cats: backend | mobile | web | team
const projects = [
  { repo: 'TriaSus', img: { src: 'img/triasus-mobile.webp', alt: { pt: 'Tela Solicitações do app mobile do TriaSus', en: 'Requests screen of the TriaSus mobile app' } }, name: 'TriaSus', url: 'https://github.com/larissavlima7-cmd/TriaSus', cats: ['backend', 'mobile', 'web', 'team'], featured: true,
    kind: { pt: 'Full Stack · Projeto em grupo', en: 'Full Stack · Team project' },
    desc: {
      pt: 'Plataforma de pré-triagem e qualificação documental para encaminhamentos nas UBSs de Americana. Garante que cada pedido chegue completo e legível à Central de Regulação, reduzindo devoluções e retrabalho. API em Java com Spring Boot, painel web em Angular e app mobile em Flutter, com acesso por perfil e registro de auditoria.',
      en: 'Pre-triage and document qualification platform for referrals at primary care units (UBS) in Americana, Brazil. Makes sure each request reaches the regulation center complete and legible, reducing returns and rework. Java Spring Boot API, Angular web dashboard and Flutter mobile app, with role-based access and audit logging.' },
    role: { pt: 'Painel web em Angular e integração com o app mobile.', en: 'Angular web dashboard and integration with the mobile app.' },
    tags: ['Java', 'Spring Boot', 'Angular', 'Flutter', 'PostgreSQL', 'JWT'] },
  { repo: 'EAM-SENAI', img: { src: 'img/eam-dashboard.webp', alt: { pt: 'Painel do EAM Control com indicadores de chamados', en: 'EAM Control dashboard with ticket indicators' } }, name: 'EAM Control', cats: ['web', 'team'], featured: true,
    kind: { pt: 'Full Stack · Projeto em grupo', en: 'Full Stack · Team project' },
    desc: {
      pt: 'Sistema de gestão de manutenção e chamados internos do INTEGRA SENAI 2026. Centraliza a abertura e o acompanhamento de chamados de manutenção e serviços internos, com testes automatizados.',
      en: 'Maintenance and internal service request management system for INTEGRA SENAI 2026. Centralizes opening and tracking of maintenance and service tickets, with automated tests.' },
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Prisma', 'SQLite', 'Vitest'] },
  { repo: 'gerenciamento-estoque', cats: ['backend', 'web'],
    kind: { pt: 'Back-End · Web', en: 'Back-End · Web' },
    desc: {
      pt: 'Sistema de controle de materiais e ativos patrimoniais para a unidade do SENAI-SP, cobrindo laboratórios, salas de aula e demais áreas.',
      en: 'Inventory and asset management system for a SENAI-SP school unit, covering labs, classrooms and other areas.' },
    tags: ['Java 21', 'Spring Boot 4', 'Spring Data JPA', 'Thymeleaf', 'PostgreSQL', 'Maven'] },
  { repo: 'EcoTrack', cats: ['mobile'], kind: { pt: 'Mobile', en: 'Mobile' },
    desc: {
      pt: 'App de hábitos sustentáveis com lista de pendentes e concluídos, dashboard de progresso, pontuação ecológica e meta semanal.',
      en: 'Sustainable habits app with pending and completed lists, progress dashboard, eco score and weekly goal.' },
    tags: ['Flutter', 'Dart', 'Provider', 'MVC'] },
  { repo: 'Evento-Check', study: true, cats: ['web'], kind: { pt: 'Front-End', en: 'Front-End' },
    desc: {
      pt: 'Protótipo de credenciamento de eventos com validação em tempo real, lista dinâmica de confirmados, modo escuro e atalhos de teclado.',
      en: 'Event check-in prototype with real-time validation, dynamic guest list, dark mode and keyboard shortcuts.' },
    tags: ['HTML', 'CSS', 'JavaScript'] },
  { repo: 'Sistema-de-Controle-de-Quitanda', study: true, cats: ['web'], kind: { pt: 'Web · MVC', en: 'Web · MVC' },
    desc: {
      pt: 'Aplicação web em MVC para controle de estoque e vendas, documentada segundo a norma ISO/IEC/IEEE 29148:2018.',
      en: 'MVC web application for stock and sales control, documented following ISO/IEC/IEEE 29148:2018.' },
    tags: ['JavaScript', 'MVC', 'Requisitos'] },
  { repo: 'Mini-Steam-CRUD', study: true, cats: ['backend'], kind: { pt: 'Terminal', en: 'CLI' },
    desc: {
      pt: 'CRUD no terminal para biblioteca de jogos e wishlist estilo Steam, com dados salvos em arquivo JSON local.',
      en: 'Terminal CRUD for a Steam-style game library and wishlist, with data stored in a local JSON file.' },
    tags: ['Python', 'JSON'] },
  { repo: 'BonVoyage', img: { src: 'img/bonvoyage.webp', alt: { pt: 'Tela inicial do BonVoyage', en: 'BonVoyage home screen' } }, cats: ['team', 'web'], kind: { pt: 'Projeto em grupo', en: 'Team project' },
    desc: {
      pt: 'Gestão de passagens aéreas: cadastro de clientes, controle de voos e reservas, emissão de passagens e relatórios.',
      en: 'Airline ticket management: customers, flights and bookings, ticket issuing and reports.' },
    tags: ['HTML', 'Trabalho em equipe'] },
  { repo: 'LifeHub', img: { src: 'img/lifehub.webp', alt: { pt: 'Página inicial do Life Hub', en: 'Life Hub home page' } }, demo: 'https://luanbasani.github.io/LifeHub/', cats: ['team', 'web'], kind: { pt: 'Projeto em grupo', en: 'Team project' },
    desc: {
      pt: 'Site estático com guia visual de descarte correto de resíduos e indicação de pontos de coleta sustentáveis.',
      en: 'Static website with a visual guide to proper waste disposal and sustainable collection points.' },
    tags: ['HTML', 'CSS', 'Trabalho em equipe'] },
];

const roles = {
  pt: ['Back-End', 'Java + Spring Boot', 'APIs REST', 'Apps mobile com Flutter'],
  en: ['Back-End', 'Java + Spring Boot', 'REST APIs', 'Flutter mobile apps'],
};

const filters = {
  all: { pt: 'Todos', en: 'All' }, backend: { pt: 'Back-End', en: 'Back-End' },
  mobile: { pt: 'Mobile', en: 'Mobile' }, web: { pt: 'Web', en: 'Web' }, team: { pt: 'Em grupo', en: 'Team' },
};

const i18n = {
  pt: {
    nav_home: 'Início', nav_about: 'Sobre', nav_projects: 'Projetos', nav_contact: 'Contato',
    pg_about_h: 'Sobre mim', pg_about_p: 'Quem sou eu, o que estudo e as tecnologias com que trabalho.',
    pg_proj_h: 'Projetos', pg_proj_p: 'Trabalhos que desenvolvi durante o curso, individuais e em grupo. Filtre por categoria.',
    home_proj_t: 'Projetos recentes', home_proj_all: 'Ver todos →',
    tile_about_k: 'Sobre', tile_about_t: 'Conheça minha trajetória', tile_about_p: 'Formação, tecnologias e o que estou estudando agora.',
    tile_contact_k: 'Contato', tile_contact_p: 'Fale comigo por e-mail ou pelas redes.', next_proj: 'Ver meus projetos →',
    footer_made: 'Feito com HTML, CSS e JavaScript',
    hero_eyebrow: 'Olá, eu sou', hero_pre: 'Desenvolvedor focado em',
    hero_lead: 'Estudante de Desenvolvimento de Sistemas no SENAI Americana e estagiário de TI. Construo aplicações com Java, Spring Boot, Flutter e JavaScript, e quero crescer como desenvolvedor back-end.',
    cta_projects: 'Ver projetos', cta_contact: 'Entrar em contato', status: 'Estagiário de TI na StarWayne · Aberto a oportunidades em desenvolvimento',
    st_repos: 'repositórios públicos', st_langs: 'linguagens usadas', st_feat: 'projetos em destaque', st_cert: 'certificações',
    about_t: 'Sobre',
    about_p1: 'Sou estudante do curso técnico integrado em Desenvolvimento de Sistemas no SENAI Americana e estagiário de TI e suporte técnico na StarWayne Tecnologia. Durante o curso construí projetos reais para aplicar na prática o que aprendo, de sistemas web e APIs a aplicativos mobile.',
    about_p2: 'Tenho interesse em back-end, APIs REST e arquitetura de software. Gosto de organizar o código em camadas (MVC), documentar o que faço e trabalhar em equipe com Git e GitHub.',
    f0_k: 'Atualmente', f1_k: 'Foco atual', f1_v: 'Java + Spring Boot', f2_k: 'Também estudo', f2_v: 'Flutter, JavaScript, PHP',
    f3_k: 'Objetivo', f3_v: 'Atuar como desenvolvedor back-end', f4_k: 'Local',
    proj_t: 'Projetos', proj_more: 'Ver todos os repositórios no GitHub →', code: 'Ver código →', site: 'Ver site ↗', role_l: 'Minha parte:', study_t: 'Exercícios e estudos', study_p: 'Projetos menores feitos para praticar conceitos das aulas.', featured: 'DESTAQUE',
    skills_t: 'Tecnologias', sk_lang: 'Linguagens', sk_back: 'Back-End & Dados', sk_front: 'Front-End & Mobile',
    sk_tools: 'Ferramentas & Práticas', sk_req: 'Levantamento de requisitos',
    edu_t: 'Formação', edu_course: 'Técnico em Desenvolvimento de Sistemas', edu_now: 'jan. 2025 – dez. 2026',
    edu_y1: '<b>1º ano:</b> lógica de programação, redes, sistemas operacionais, HTML, fundamentos de back-end, banco de dados e levantamento de requisitos.',
    edu_y2: '<b>2º ano:</b> back-end avançado, desenvolvimento mobile, front-end e projetos completos, do planejamento à entrega.',
    exp_t: 'Experiência', exp1_role: 'Estagiário de TI / Suporte Técnico', exp1_meta: 'jul. 2026 – atual · Americana, SP',
    exp1_desc: 'Suporte técnico e atendimento a usuários, com diagnóstico e resolução de problemas em computadores, softwares e sistemas. Manutenção e configuração de equipamentos, instalação de programas e suporte em ambiente Windows. Também participo de atividades de desenvolvimento e tecnologia.',
    exp2_role: 'Voluntário · Projeto Natal Feliz', exp2_meta: 'dez. 2024',
    exp2_desc: 'Arrecadação, organização e entrega de brinquedos para crianças de uma comunidade carente de Americana. Desenvolvi trabalho em equipe, empatia, responsabilidade social e comunicação.',
    edu2_course: 'Ensino Médio', cert_t: 'Certificações', hl_t: 'Destaques',
    hl1: 'Participei representando o SENAI Americana, com mais 14 colegas, do desafio de sustentabilidade e inovação com mais de 200 estudantes (jun. 2026).',
    sk_it: 'Suporte & Infraestrutura', sk_support: 'Suporte técnico', sk_net: 'Redes de computadores', sk_maint: 'Manutenção de computadores',
    contact_h: 'Vamos trabalhar juntos?', contact_p: 'Sou estagiário de TI e estou aberto a oportunidades na área de desenvolvimento. Vamos conversar?',
  },
  en: {
    nav_home: 'Home', nav_about: 'About', nav_projects: 'Projects', nav_contact: 'Contact',
    pg_about_h: 'About me', pg_about_p: 'Who I am, what I study and the technologies I work with.',
    pg_proj_h: 'Projects', pg_proj_p: "Work I've built during the course, solo and in teams. Filter by category.",
    home_proj_t: 'Recent projects', home_proj_all: 'See all →',
    tile_about_k: 'About', tile_about_t: 'Get to know my journey', tile_about_p: "Education, technologies and what I'm studying right now.",
    tile_contact_k: 'Contact', tile_contact_p: 'Reach me by email or on social media.', next_proj: 'See my projects →',
    footer_made: 'Built with HTML, CSS and JavaScript',
    hero_eyebrow: "Hi, I'm", hero_pre: 'Developer focused on',
    hero_lead: "Systems Development student at SENAI Americana and IT intern. I build applications with Java, Spring Boot, Flutter and JavaScript, and I want to grow as a back-end developer.",
    cta_projects: 'View projects', cta_contact: 'Get in touch', status: 'IT intern at StarWayne · Open to development opportunities',
    st_repos: 'public repositories', st_langs: 'languages used', st_feat: 'featured projects', st_cert: 'certifications',
    about_t: 'About',
    about_p1: "I'm studying for an integrated technical degree in Systems Development at SENAI Americana and working as an IT support intern at StarWayne Tecnologia. During the course I've built real projects to put what I learn into practice, from web systems and APIs to mobile apps.",
    about_p2: "I'm interested in back-end, REST APIs and software architecture. I like organizing code in layers (MVC), documenting my work and collaborating with Git and GitHub.",
    f0_k: 'Currently', f1_k: 'Current focus', f1_v: 'Java + Spring Boot', f2_k: 'Also learning', f2_v: 'Flutter, JavaScript, PHP',
    f3_k: 'Goal', f3_v: 'Work as a back-end developer', f4_k: 'Location',
    proj_t: 'Projects', proj_more: 'See all repositories on GitHub →', code: 'View code →', site: 'Visit site ↗', role_l: 'My part:', study_t: 'Exercises and studies', study_p: 'Smaller projects built to practice concepts from class.', featured: 'FEATURED',
    skills_t: 'Technologies', sk_lang: 'Languages', sk_back: 'Back-End & Data', sk_front: 'Front-End & Mobile',
    sk_tools: 'Tools & Practices', sk_req: 'Requirements analysis',
    edu_t: 'Education', edu_course: 'Technical Degree in Systems Development', edu_now: 'Jan 2025 – Dec 2026',
    edu_y1: '<b>Year 1:</b> programming logic, networking, operating systems, HTML, back-end fundamentals, databases and requirements analysis.',
    edu_y2: '<b>Year 2:</b> advanced back-end, mobile development, front-end and full projects, from planning to delivery.',
    exp_t: 'Experience', exp1_role: 'IT Intern / Technical Support', exp1_meta: 'Jul 2026 – present · Americana, SP',
    exp1_desc: 'Technical support and user assistance, diagnosing and solving problems with computers, software and systems. Equipment maintenance and setup, software installation and Windows support. I also take part in development and technology activities.',
    exp2_role: 'Volunteer · Natal Feliz Project', exp2_meta: 'Dec 2024',
    exp2_desc: 'Collected, organized and delivered toys to children in an underprivileged community in Americana. Built teamwork, empathy, social responsibility and communication skills.',
    edu2_course: 'High School', cert_t: 'Certifications', hl_t: 'Highlights',
    hl1: 'Took part representing SENAI Americana, with 14 classmates, in a sustainability and innovation challenge with over 200 students (Jun 2026).',
    sk_it: 'Support & Infrastructure', sk_support: 'Technical support', sk_net: 'Computer networking', sk_maint: 'Computer maintenance',
    contact_h: "Let's work together?", contact_p: "I'm an IT intern and open to opportunities in software development. Let's talk?",
  },
};

let lang = localStorage.getItem('lang') || (navigator.language.startsWith('pt') ? 'pt' : 'en');
let filter = 'all';

const nameOf = p => p.name || p.repo;

function renderProjects() {
  const grid = document.getElementById('grid');
  if (!grid) return;
  const limit = +grid.dataset.limit || 0;
  const all = projects.filter(p => filter === 'all' || p.cats.includes(filter));
  let main = all.filter(p => !p.study);
  if (limit) main = main.slice(0, limit);
  const big = p => p.featured && filter === 'all' && !limit;
  grid.innerHTML = main.map((p, i) => `
    <article class="card${big(p) ? ' feat' : ''}" style="animation-delay:${i * 60}ms">
      ${p.img ? `<img class="shot${p.img.fit ? ' ' + p.img.fit : ''}" src="${p.img.src}" alt="${p.img.alt[lang]}" loading="lazy" >` : ''}
      <div class="body">
        ${big(p) ? `<span class="badge">${i18n[lang].featured}</span>` : ''}
        <h4>${nameOf(p)}</h4>
        <p class="kind mono">${p.kind[lang]}</p>
        <p class="d">${p.desc[lang]}</p>
        ${p.role ? `<p class="role"><b>${i18n[lang].role_l}</b> ${p.role[lang]}</p>` : ''}
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <a href="${p.url || GH + p.repo}" target="_blank" rel="noopener">${i18n[lang].code}</a>${p.demo ? ` <a class="demo" href="${p.demo}" target="_blank" rel="noopener">${i18n[lang].site}</a>` : ''}
      </div>
    </article>`).join('');

  const study = document.getElementById('study');
  if (!study) return;
  const rows = all.filter(p => p.study);
  study.innerHTML = rows.length ? `
    <h3 class="section-title small">${i18n[lang].study_t}</h3>
    <p class="study-note">${i18n[lang].study_p}</p>
    <div class="study-list">${rows.map(p => `
      <a class="study-row" href="${GH}${p.repo}" target="_blank" rel="noopener">
        <b>${nameOf(p)}</b><span>${p.desc[lang]}</span><em class="mono">${p.tags.join(' · ')}</em>
      </a>`).join('')}</div>` : '';
}

function renderFilters() {
  const el = document.getElementById('filters');
  if (!el) return;
  el.innerHTML = Object.keys(filters).map(k =>
    `<button class="chip${k === filter ? ' on' : ''}" data-f="${k}">${filters[k][lang]}</button>`).join('');
  el.querySelectorAll('.chip').forEach(b => b.onclick = () => { filter = b.dataset.f; renderFilters(); renderProjects(); });
}

function renderMarquee() {
  if (!document.getElementById('marquee')) return;
  const items = ['Java', 'Spring Boot', 'Flutter', 'Dart', 'PostgreSQL', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'HTML', 'CSS', 'Git', 'GitHub', 'Maven', 'Node.js'];
  const html = items.map(t => `<span>${t}</span>`).join('');
  document.getElementById('marquee').innerHTML = html + html;
}

function apply() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = i18n[lang][el.dataset.i18n];
    if (v) el.innerHTML = v;
  });
  document.getElementById('lang').textContent = lang === 'pt' ? 'EN' : 'PT';
  renderFilters();
  renderProjects();
  startTyping();
}

// Digitação do cargo
let typeTimer;
function startTyping() {
  clearTimeout(typeTimer);
  const el = document.getElementById('typed');
  if (!el) return;
  const words = roles[lang];
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = words[0]; return; }
  let w = 0, c = 0, del = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; typeTimer = setTimeout(tick, 1600); return; }
    if (del && c === 0) { del = false; w = (w + 1) % words.length; }
    c += del ? -1 : 1;
    typeTimer = setTimeout(tick, del ? 35 : 75);
  })();
}

// Números ao vivo do GitHub (com valores padrão se a API falhar)
function countUp(el, to) {
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / 900, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}
async function loadStats() {
  if (!document.getElementById('st_repos')) return;
  let repos = 56, langs = 9;
  try {
    const r = await fetch('https://api.github.com/users/LuanBasani/repos?per_page=100');
    if (r.ok) {
      const d = await r.json();
      repos = d.length;
      langs = new Set(d.map(x => x.language).filter(Boolean)).size;
    }
  } catch (e) {}
  document.getElementById('st_repos').dataset.n = repos;
  const sp = document.getElementById('st_proj'); if (sp) sp.dataset.n = projects.filter(p => !p.study).length;
  document.getElementById('st_langs').dataset.n = langs;
}

// Brilho que segue o mouse nos cards
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
});

document.getElementById('lang').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  localStorage.setItem('lang', lang);
  apply();
});

document.getElementById('year').textContent = new Date().getFullYear();
renderMarquee();
apply();

// Revelar ao rolar + contadores
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-n]').forEach(b => countUp(b, +b.dataset.n));
  io.unobserve(e.target);
}), { threshold: 0.15 });
loadStats().finally(() => document.querySelectorAll('.reveal').forEach(el => io.observe(el)));

// Barra de progresso de rolagem
addEventListener('scroll', () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  document.getElementById('progress').style.width = (max > 0 ? h.scrollTop / max * 100 : 0) + '%';
}, { passive: true });
