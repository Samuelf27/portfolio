// ===== Ano no footer =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Navbar scroll =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== Menu mobile =====
const toggle = document.getElementById('navToggle');
const links = document.querySelector('.nav__links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// ===== Efeito de digitação =====
const roles = ['Desenvolvedor Full-Stack', 'Next.js & TypeScript', 'React & Node.js', 'Apaixonado por código'];
const typed = document.getElementById('typed');
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) { c++; setTimeout(type, 70); }
  else if (deleting && c > 0) { c--; setTimeout(type, 35); }
  else {
    deleting = !deleting;
    if (!deleting) r = (r + 1) % roles.length;
    setTimeout(type, deleting ? 1400 : 250);
  }
}
type();

// ===== Stack =====
const stack = [
  { name: 'Next.js', color: '#fff' }, { name: 'React', color: '#61dafb' },
  { name: 'TypeScript', color: '#3178c6' }, { name: 'JavaScript', color: '#f7df1e' },
  { name: 'Node.js', color: '#339933' }, { name: 'Supabase', color: '#3ecf8e' },
  { name: 'Tailwind', color: '#38bdf8' }, { name: 'HTML5', color: '#e34f26' },
  { name: 'CSS3', color: '#1572b6' }, { name: 'Python', color: '#3776ab' },
  { name: 'MySQL', color: '#4479a1' }, { name: 'Power BI', color: '#f2c811' },
  { name: 'Git', color: '#f05032' }, { name: 'PHP', color: '#777bb4' },
];
document.getElementById('stackGrid').innerHTML = stack.map(t => `
  <div class="tech reveal">
    <span class="tech__dot" style="background:${t.color}"></span>${t.name}
  </div>`).join('');

// ===== Projetos =====
const projects = [
  {
    icon: '🎨', title: '1M2F Art Gallery',
    desc: 'Site institucional desenvolvido e mantido em produção para uma galeria de arte em São Paulo.',
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    live: 'https://1m2f.com/', repo: null,
  },
  {
    icon: '✨', title: 'SFN Creative',
    desc: 'Desenvolvimento de site e melhorias contínuas, com foco em performance e design.',
    tags: ['Next.js', 'TypeScript', 'Node.js'],
    live: 'https://sfncreative.tech/', repo: null,
  },
  {
    icon: '🍦', title: 'Doce Sabor',
    desc: 'Plataforma full-stack de pedidos online: catálogo, carrinho, checkout, cupons e painel admin.',
    tags: ['Node.js', 'Express', 'MySQL', 'JWT'],
    live: null, repo: 'https://github.com/Samuelf27/doce_sabor_fullstack_food_ordering_platform',
  },
  {
    icon: '📊', title: 'Score de Clientes (ML)',
    desc: 'Modelos de classificação em Python para prever score de crédito, com até 82% de acurácia.',
    tags: ['Python', 'scikit-learn', 'Pandas'],
    live: null, repo: 'https://github.com/Samuelf27/Analise_de_Score_de_Clientes_com_Python_Pandas_Sklearn',
  },
  {
    icon: '🤖', title: 'Chatbot com IA',
    desc: 'Chat interativo em tempo real com a API da OpenAI, histórico de conversa e interface moderna.',
    tags: ['Python', 'Streamlit', 'OpenAI'],
    live: null, repo: 'https://github.com/Samuelf27/Chatbot_Com_IA_Streamlit_OpenAI_Python',
  },
  {
    icon: '📈', title: 'Dashboards Power BI',
    desc: 'Coleção de dashboards de vendas, financeiro, produção e RH com Power Query e DAX.',
    tags: ['Power BI', 'DAX', 'Excel'],
    live: null, repo: 'https://github.com/Samuelf27?tab=repositories&q=power_bi',
  },
];
document.getElementById('projects').innerHTML = projects.map(p => `
  <article class="project reveal">
    <div class="project__top">
      <span class="project__icon">${p.icon}</span>
      <div class="project__links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">🔗 Site</a>` : ''}
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">‹/› Código</a>` : ''}
      </div>
    </div>
    <h3 class="project__title">${p.title}</h3>
    <p class="project__desc">${p.desc}</p>
    <div class="project__tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
  </article>`).join('');

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Acessibilidade: revela tudo de imediato para quem prefere movimento reduzido
if (matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
