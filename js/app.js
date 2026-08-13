// ===== App State =====
let currentLang = localStorage.getItem('lang') || 'zh';
let currentTheme = localStorage.getItem('theme') || 'light';
let currentCategory = 'all';

// ===== Translations helper =====
function t(key) {
  const keys = key.split('.');
  let val = translations[currentLang];
  for (const k of keys) { val = val?.[k]; }
  return val || key;
}

function T(key) {
  return translations[currentLang]?.[key] || key;
}

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();
  initSearch();
  initKeyboardShortcuts();
  updateStaticText();
  render();
});

// ===== Theme =====
function initTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeToggle();
}
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeToggle();
}
function updateThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.textContent = currentTheme === 'light' ? '\u{1F319}' : '\u2600\uFE0F';
    btn.setAttribute('aria-label', T('darkMode'));
  }
}

// ===== Language =====
function initLang() {
  document.documentElement.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
  updateLangToggle();
}
function toggleLang() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  localStorage.setItem('lang', currentLang);
  document.documentElement.setAttribute('lang', currentLang === 'zh' ? 'zh-CN' : 'en');
  updateLangToggle();
  updateStaticText();
  render();
}
function updateLangToggle() {
  document.querySelector('.lang-zh')?.classList.toggle('active', currentLang === 'zh');
  document.querySelector('.lang-en')?.classList.toggle('active', currentLang === 'en');
}

// ===== Search =====
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input) return;
  input.placeholder = T('searchPlaceholder');
  input.addEventListener('input', (e) => {
    const q = e.target.value.trim();
    if (!q) { results.classList.remove('active'); return; }
    renderSearchResults(q);
  });
  input.addEventListener('focus', () => {
    if (input.value.trim().length > 0) results.classList.add('active');
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrap')) results?.classList.remove('active');
  });
}

function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.target.matches('input, textarea, [contenteditable]')) {
      e.preventDefault();
      document.getElementById('search-input')?.focus();
    }
    if (e.key === 'Escape') {
      document.getElementById('search-input')?.blur();
      document.getElementById('search-results')?.classList.remove('active');
    }
  });
}

function renderSearchResults(query) {
  const results = document.getElementById('search-results');
  if (!results) return;
  const q = query.toLowerCase();
  const matched = articles.filter(a => {
    const title = (a.title[currentLang] || a.title.en || '').toLowerCase();
    const desc = (a.desc[currentLang] || a.desc.en || '').toLowerCase();
    const cat = (categoryMap[a.category]?.[currentLang] || '').toLowerCase();
    return title.includes(q) || desc.includes(q) || cat.includes(q);
  }).slice(0, 8);
  if (matched.length === 0) {
    results.innerHTML = `<div class="search-empty">${T('searchNoResults')}</div>`;
  } else {
    results.innerHTML = matched.map(a => `
      <a href="#article-${a.id}" class="search-results-item" onclick="closeSearch()">
        <div class="cat" style="color:var(--color-accent)">${categoryMap[a.category]?.[currentLang] || a.category}</div>
        <div class="title">${a.title[currentLang] || a.title.en}</div>
      </a>
    `).join('');
  }
  results.classList.add('active');
}
function closeSearch() { document.getElementById('search-results')?.classList.remove('active'); }

// ===== Category Pills =====
function initCategoryPills() {
  const container = document.getElementById('category-pills');
  if (!container) return;
  const cats = ['all','physics','chemistry','biology','astronomy','technology','mathematics','society','history'];
  container.innerHTML = cats.map(cat => `
    <span class="category-pill ${cat === currentCategory ? 'active' : ''}" 
          data-cat="${cat}" onclick="setCategory('${cat}')">${T('categories.' + cat)}</span>
  `).join('');
}

function setCategory(cat) {
  currentCategory = cat;
  initCategoryPills();
  renderArticleList();
  updateStaticText();
  window.scrollTo(0, 0);
}

// ===== Router =====
function getRoute() {
  const hash = window.location.hash || '#home';
  if (hash.startsWith('#article-')) {
    return { page: 'article', id: hash.replace('#article-', '') };
  }
  if (hash.startsWith('#category-')) {
    return { page: 'home', category: hash.replace('#category-', '') };
  }
  if (hash === '#grownups' || hash === '#for-grownups') {
    return { page: 'grownups' };
  }
  return { page: 'home' };
}

function render() {
  const route = getRoute();
  const main = document.getElementById('main-content');
  if (!main) return;

  if (route.page === 'article') {
    const article = articles.find(a => a.id === route.id);
    if (article) {
      currentCategory = article.category;
      main.innerHTML = renderArticle(article);
      initCategoryPills();
      window.scrollTo(0, 0);
    } else {
      main.innerHTML = `<div class="page-notfound"><h2>404</h2><p>文章未找到。<a href="#home">${T('home')}</a></p></div>`;
    }
  } else if (route.page === 'grownups') {
    main.innerHTML = renderGrownupsPage();
    window.scrollTo(0, 0);
  } else {
    if (route.category && route.category !== 'all') {
      currentCategory = route.category;
    }
    main.innerHTML = renderArticleList();
    initCategoryPills();
    window.scrollTo(0, 0);
  }
  updateStaticText();
  updateNavActiveState(route);
}

function updateNavActiveState(route) {
  // Update active nav styling
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  if (route.page === 'home') {
    document.querySelector('.nav-all-articles')?.classList.add('active');
  } else if (route.page === 'grownups') {
    document.querySelector('.nav-for-grownups')?.classList.add('active');
  }
}

function renderGrownupsPage() {
  return `
    <div class="grownups-page">
      <div class="grownups-hero">
        <h1>${currentLang === 'zh' ? '家长导读' : 'For Grownups'}</h1>
        <p class="grownups-subtitle">${currentLang === 'zh' 
          ? '这里有一些方法，帮助你在读完文章后和孩子继续探索。' 
          : 'Here are ways to continue exploring after reading with your child.'}</p>
      </div>
      <div class="grownups-tips">
        <div class="grownup-tip-card">
          <div class="tip-icon">\u{1F4AC}</div>
          <h3>${currentLang === 'zh' ? '多追问' : 'Ask more'}</h3>
          <p>${currentLang === 'zh' 
            ? '每读完一段，问孩子：「你觉得为什么呢？」让他们先猜，再看答案。' 
            : 'After each section, ask: "What do you think?" Let them guess before reading on.'}</p>
        </div>
        <div class="grownup-tip-card">
          <div class="tip-icon">\u{1F50D}</div>
          <h3>${currentLang === 'zh' ? '动手试试' : 'Try it'}</h3>
          <p>${currentLang === 'zh' 
            ? '每篇文章底部都有「小实验」环节。准备材料，和孩子一起做。' 
            : 'Each article has a "Try it" section. Grab the materials and test it together.'}</p>
        </div>
        <div class="grownup-tip-card">
          <div class="tip-icon">\u{1F517}</div>
          <h3>${currentLang === 'zh' ? '扩展联系' : 'Connect'}</h3>
          <p>${currentLang === 'zh' 
            ? '读完不要停。继续问：「我们今天遇到的现象，和这篇文章有什么相似？」' 
            : 'Don\'t stop at reading. Ask: "Where do we see something like this every day?"'}</p>
        </div>
        <div class="grownup-tip-card">
          <div class="tip-icon">\u{1F4DA}</div>
          <h3>${currentLang === 'zh' ? '延伸阅读' : 'Read more'}</h3>
          <p>${currentLang === 'zh' 
            ? '每篇文章末尾都有「继续阅读」推荐同主题内容。一连串读下去，形成知识脉络。' 
            : 'At the end of each article are related links. Follow them to build connections.'}</p>
        </div>
      </div>
      <div class="grownups-categories">
        <h2>${currentLang === 'zh' ? '按类别浏览' : 'Browse by Category'}</h2>
        <div class="cat-quick-grid">
          ${Object.entries(categoryMap).map(([k, v]) => `
            <a href="#category-${k}" class="cat-quick-card" style="--accent: var(--color-${k}, #888)">
              <span class="cat-quick-name">${v[currentLang] || v.en}</span>
              <span class="cat-quick-count">${articles.filter(a => a.category === k).length}</span>
            </a>
          `).join('')}
        </div>
      </div>
      <div class="grownups-actions">
        <a href="#home" class="btn-primary">${currentLang === 'zh' ? '查看全部文章' : 'See all articles'}</a>
      </div>
    </div>
  `;
}

// ===== Article List =====
function renderArticleList() {
  const filtered = currentCategory === 'all'
    ? articles
    : articles.filter(a => a.category === currentCategory);

  const catTitle = currentCategory === 'all' ? T('latestArticles') : categoryMap[currentCategory]?.[currentLang] || currentCategory;

  return `
    <div class="category-list" id="category-pills"></div>
    <h2 class="page-title">${catTitle} <span style="font-size:0.8rem;color:var(--color-text-muted);font-weight:400;margin-left:1rem">${filtered.length} ${currentLang === 'zh' ? '篇' : 'articles'}</span></h2>
    <div class="articles-grid">
      ${filtered.map(a => renderArticleCard(a)).join('')}
    </div>
    ${filtered.length === 0 ? `<p style="text-align:center;color:var(--color-text-muted);padding:3rem 0">${T('searchNoResults')}</p>` : ''}
  `;
}

function renderArticleCard(a) {
  const catName = categoryMap[a.category]?.[currentLang] || a.category;
  const title = a.title[currentLang] || a.title.en || '';
  const desc = a.desc[currentLang] || a.desc.en || '';
  const isTranslated = !title.includes('翻译中') && !title.includes('Translation');
  return `
    <a href="#article-${a.id}" class="article-card ${isTranslated ? '' : 'card-enonly'}">
      <div class="article-card-category" style="color:var(--color-accent)">
        ${catName} ${isTranslated ? '' : (currentLang === 'zh' ? '<span style="font-size:0.7rem;color:var(--color-text-muted)">(英文)</span>' : '')}
      </div>
      <div class="article-card-title">${title}</div>
      <div class="article-card-desc">${desc}</div>
      <div class="article-card-meta">
        <span>${a.date}</span>
        <span class="dot">·</span>
        <span>${a.readTime?.[currentLang] || '7'} ${T('minRead')}</span>
      </div>
    </a>
  `;
}

// ===== Article Detail =====
function renderArticle(a) {
  const lang = currentLang;
  const catName = categoryMap[a.category]?.[lang] || a.category;
  const title = a.title[lang] || a.title.en || '';
  const contentHtml = a.content[lang] || a.content.en || '';

  const related = articles
    .filter(x => x.category === a.category && x.id !== a.id && (x.title.zh && !x.title.zh.includes('翻译中')))
    .slice(0, 3);
  const linkToNext = articles
    .filter(x => x.category === a.category && x.id !== a.id)
    .slice(0, 1);

  // Use a category-themed gradient hero banner
  const catGradientHero = renderCatHero(a.category, title);

  return `
    <article class="article-detail">
      <div class="article-breadcrumb">
        <a href="#category-${a.category}" style="color:var(--color-${a.category}, var(--color-accent))">${catName}</a>
      </div>
      <h1 class="article-title">${title}</h1>
      ${catGradientHero}
      <div class="article-actions">
        <button class="action-btn" onclick="readArticle('${a.id}')">\u{1F50A} ${lang === 'zh' ? '朗读' : 'Read'}</button>
        <button class="action-btn" onclick="shareArticle('${a.id}')">\u2B06\uFE0F ${T('share')}</button>
        <button class="action-btn" onclick="copyLink('${a.id}')" id="copy-btn-${a.id}">\u{1F517} ${T('copy')}</button>
        <button class="action-btn" onclick="window.print()">\u{1F5A8}\uFE0F ${T('print')}</button>
      </div>
      <div class="article-body">
        <p class="article-lead">${a.desc?.[lang] || a.desc?.en || ''}</p>
        ${contentHtml}
        ${renderInlineImages(a)}
        ${renderCallouts(a)}
        ${renderExperiments(a)}
      </div>
      ${related.length > 0 ? `
        <div class="related-section">
          <h3 class="related-title">${T('keepExploring')}</h3>
          <div class="related-grid">
            ${related.map(r => `
              <a href="#article-${r.id}" class="related-card">
                <div class="cat-label" style="color:var(--color-accent)">${categoryMap[r.category]?.[lang] || r.category}</div>
                <div class="card-h">${r.title[lang] || r.title.en || ''}</div>
              </a>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </article>
  `;
}

// ===== Category-themed Hero Banner =====
function renderCatHero(category, title) {
  const icons = {
    physics: '\u269B\uFE0F',
    chemistry: '\u{1F9EA}',
    biology: '\u{1F9EB}',
    astronomy: '\u{1F30C}',
    technology: '\u{1F4BB}',
    mathematics: '\u{1F9EE}',
    society: '??',
    history: '\u{1F4DC}',
    earth: '\u{1F30D}',
    medicine: '\u{1FA7A}',
    everyday: '\u{1F4A1}',
  };
  const icon = icons[category] || '\u{1F4D6}';
  return `
    <div class="cat-hero-banner" data-cat="${category}">
      <span class="cat-hero-icon">${icon}</span>
      <span class="cat-hero-cat">${categoryMap[category]?.[currentLang] || category}</span>
    </div>
  `;
}

// ===== Inline Images =====
function renderInlineImages(a) {
  return '';
}

// ===== Callout (Myth Check) =====
function renderCallouts(a) {
  if (!a.callouts_zh || !a.callouts_zh.length) return '';
  const c = a.callouts_zh[0];
  return `
    <div class="callout callout-myth">
      <div class="callout-icon">\u2753</div>
      <div class="callout-body">
        <strong>${currentLang === 'zh' ? '等等——这是真的吗？' : 'Wait — is that true?'}</strong>
        <p>${c.body || currentLang === 'zh' ? '我们都听过那个解释，但它可能并不完整。' : 'We all heard that explanation, but it might not be the whole story.'}</p>
      </div>
    </div>
  `;
}

// ===== Experiment Box =====
function renderExperiments(a) {
  if (!a.experiments_zh || !a.experiments_zh.length) return '';
  const e = a.experiments_zh[0];
  return `
    <div class="callout callout-experiment">
      <div class="callout-icon">\u{1F52C}</div>
      <div class="callout-body">
        <strong>${currentLang === 'zh' ? '动手实验' : 'Experiment'}</strong>
        <p>${e.body || (currentLang === 'zh' ? '试试在家验证这个原理。' : 'Try this at home to verify the principle.')}</p>
      </div>
    </div>
  `;
}

// ===== Audio / TTS =====
let currentUtterance = null;
function readArticle(id) {
  if (!('speechSynthesis' in window)) {
    showToast(currentLang === 'zh' ? '你的浏览器不支持朗读' : 'Your browser does not support audio');
    return;
  }
  if (currentUtterance) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
    showToast(currentLang === 'zh' ? '已停止朗读' : 'Stopped reading');
    return;
  }
  const a = articles.find(x => x.id === id);
  if (!a) return;
  const text = (a.content[currentLang] || a.content.en || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 2000);
  const utter = new SpeechSynthesisUtterance(text);
  const langCode = currentLang === 'zh' ? 'zh-CN' : 'en-US';
  utter.lang = langCode;
  utter.rate = currentLang === 'zh' ? 0.95 : 0.9;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v => v.lang.startsWith(currentLang === 'zh' ? 'zh' : 'en'));
  if (v) utter.voice = v;
  utter.onend = () => { currentUtterance = null; };
  currentUtterance = utter;
  window.speechSynthesis.speak(utter);
  showToast(currentLang === 'zh' ? '开始朗读...' : 'Reading aloud...');
}

// ===== Share / Copy =====
function shareArticle(id) {
  const a = articles.find(x => x.id === id);
  const url = location.origin + location.pathname + '#article-' + id;
  if (navigator.share) {
    navigator.share({ title: a?.title?.[currentLang] || a?.title?.en || '', url });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => showToast(T('toastCopied')));
  } else { fallbackCopy(url); }
}
function copyLink(id) {
  const url = location.origin + location.pathname + '#article-' + id;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      showToast(T('toastCopied'));
      const btn = document.getElementById('copy-btn-' + id);
      if (btn) {
        btn.classList.add('copied');
        setTimeout(() => btn.classList.remove('copied'), 2000);
      }
    });
  } else { fallbackCopy(url); }
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(T('toastCopied')); } catch(e) { showToast('Copy failed'); }
  document.body.removeChild(ta);
}

// ===== Toast =====
function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ===== Static text on language change =====
function updateStaticText() {
  const el = (id) => document.getElementById(id);
  const q = (s) => document.querySelector(s);

  const siteTitle = el('site-title');
  if (siteTitle) siteTitle.textContent = T('siteTitle');

  const navAll = q('.nav-all-articles');
  if (navAll) navAll.textContent = T('navAllArticles');
  const navGrown = q('.nav-for-grownups');
  if (navGrown) navGrown.textContent = T('navForGrownups');

  const searchInput = el('search-input');
  if (searchInput) searchInput.placeholder = T('searchPlaceholder');

  const fAbout = q('.footer-about-title');
  if (fAbout) fAbout.textContent = T('footerAboutTitle');
  const fAboutText = q('.footer-about-text');
  if (fAboutText) fAboutText.textContent = T('footerAboutText');
  const fSections = q('.footer-sections-title');
  if (fSections) fSections.textContent = T('footerSectionsTitle');
  const fSite = q('.footer-site-title');
  if (fSite) fSite.textContent = T('footerSiteTitle');
  const fHome = q('.footer-home');
  if (fHome) fHome.textContent = T('home');
  const fRss = q('.footer-rss');
  if (fRss) fRss.textContent = T('rssFeed');

  updateThemeToggle();
}

// ===== Listen for hash changes =====
window.addEventListener('hashchange', render);

// ===================================================================
//  KNOWLEDGE GRAPH — Force-directed graph on canvas
// ===================================================================
let kgState = {
  nodes: [],
  edges: [],
  simulation: null,
  canvas: null,
  ctx: null,
  transform: { x: 0, y: 0, k: 1 },
  isDragging: false,
  dragNode: null,
  hoverNode: null,
  raf: null,
};

function toggleKnowledgeGraph() {
  const overlay = document.getElementById('kg-overlay');
  const isOpen = overlay.classList.contains('active');
  if (isOpen) {
    overlay.classList.remove('active');
    if (kgState.raf) cancelAnimationFrame(kgState.raf);
    window.removeEventListener('resize', kgResize);
  } else {
    overlay.classList.add('active');
    // Update title
    const titleEl = document.getElementById('kg-title');
    if (titleEl) titleEl.textContent = currentLang === 'zh' ? '知识地图' : 'Knowledge Map';
    // Small delay to let layout settle
    requestAnimationFrame(() => initKnowledgeGraph());
  }
}

function kgResize() {
  if (!kgState.canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = kgState.canvas.parentElement.getBoundingClientRect();
  kgState.canvas.width = rect.width * dpr;
  kgState.canvas.height = rect.height * dpr;
  kgState.canvas.style.width = rect.width + 'px';
  kgState.canvas.style.height = rect.height + 'px';
  kgState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initKnowledgeGraph() {
  const canvas = document.getElementById('kg-canvas');
  const ctx = canvas.getContext('2d');
  kgState.canvas = canvas;
  kgState.ctx = ctx;

  // Build graph data
  buildGraphData();

  // Setup canvas size
  kgResize();

  // Build legend
  buildLegend();

  // Mouse/touch interaction
  setupGraphInteraction();

  // Start simulation
  startSimulation();

  window.addEventListener('resize', kgResize);
}

function buildGraphData() {
  const catColors = {
    physics: '#3b82f6',
    chemistry: '#10b981',
    biology: '#ec4899',
    astronomy: '#8b5cf6',
    technology: '#f59e0b',
    mathematics: '#06b6d4',
    society: '#f97316',
    history: '#a855f7',
  };
  const N = 80; // max nodes to render for perf
  const filtered = articles.slice(0, N);

  kgState.nodes = filtered.map((a, i) => {
    const angle = (i / filtered.length) * Math.PI * 2;
    const r = 100 + Math.random() * 200;
    return {
      id: a.id,
      label: (a.title?.[currentLang] || a.title?.en || '').replace(/\?$/, '').slice(0, 30),
      category: a.category,
      color: catColors[a.category] || '#999',
      x: Math.cos(angle) * r,
      y: Math.sin(angle) * r,
      vx: 0,
      vy: 0,
      radius: 5 + (a.callouts_zh?.length ? 2 : 0),
    };
  });

  // Build edges: same category + shared tags
  const edges = [];
  const nodeMap = {};
  kgState.nodes.forEach(n => { nodeMap[n.id] = n; });
  const artsById = {};
  filtered.forEach(a => { artsById[a.id] = a; });

  for (let i = 0; i < kgState.nodes.length; i++) {
    for (let j = i + 1; j < kgState.nodes.length; j++) {
      const a = artsById[kgState.nodes[i].id];
      const b = artsById[kgState.nodes[j].id];
      let weight = 0;
      if (a.category === b.category) weight += 2;
      // shared tags
      const tagsA = new Set(a.tags?.[currentLang] || a.tags?.en || []);
      const tagsB = b.tags?.[currentLang] || b.tags?.en || [];
      for (const t of tagsB) if (tagsA.has(t)) weight += 1;
      if (weight >= 2) {
        edges.push({ source: kgState.nodes[i], target: kgState.nodes[j], weight });
      }
    }
  }
  kgState.edges = edges;
}

function buildLegend() {
  const legend = document.getElementById('kg-legend');
  if (!legend) return;
  const categories = ['physics','chemistry','biology','astronomy','technology','mathematics','society','history'];
  const catColors = {
    physics: '#3b82f6', chemistry: '#10b981', biology: '#ec4899', astronomy: '#8b5cf6',
    technology: '#f59e0b', mathematics: '#06b6d4', society: '#f97316', history: '#a855f7',
  };
  const nameKey = {
    physics: 'categories.physics', chemistry: 'categories.chemistry', biology: 'categories.biology',
    astronomy: 'categories.astronomy', technology: 'categories.technology', mathematics: 'categories.mathematics',
    society: 'categories.society', history: 'categories.history',
  };
  legend.innerHTML = categories.map(cat => `
    <span class="kg-legend-item">
      <span class="kg-legend-dot" style="background:${catColors[cat]}"></span>
      ${T(nameKey[cat])}
    </span>
  `).join('');
}

function setupGraphInteraction() {
  const canvas = kgState.canvas;
  if (!canvas) return;

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const isTouch = e.touches && e.touches[0];
    const cx = isTouch ? e.touches[0].clientX : e.clientX;
    const cy = isTouch ? e.touches[0].clientY : e.clientY;
    return {
      x: (cx - rect.left - kgState.transform.x) / kgState.transform.k,
      y: (cy - rect.top - kgState.transform.y) / kgState.transform.k,
      rawX: cx,
      rawY: cy,
    };
  }

  function findNode(pos) {
    for (let i = kgState.nodes.length - 1; i >= 0; i--) {
      const n = kgState.nodes[i];
      const dx = pos.x - n.x;
      const dy = pos.y - n.y;
      if (dx*dx + dy*dy < (n.radius+5)*(n.radius+5)) return n;
    }
    return null;
  }

  // Mouse wheel zoom
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    kgState.transform.k = Math.max(0.3, Math.min(3, kgState.transform.k * delta));
  }, { passive: false });

  // Mouse down
  canvas.addEventListener('mousedown', (e) => {
    const pos = getPos(e);
    const node = findNode(pos);
    if (node) {
      kgState.isDragging = true;
      kgState.dragNode = node;
    } else {
      kgState.isDragging = true;
      kgState.dragNode = null;
      kgState._lastMouse = { x: e.clientX, y: e.clientY };
    }
  });

  // Mouse move
  canvas.addEventListener('mousemove', (e) => {
    const pos = getPos(e);
    const node = findNode(pos);

    // Tooltip
    const tooltip = document.getElementById('kg-tooltip');
    if (node && !kgState.dragNode) {
      kgState.hoverNode = node;
      if (tooltip) {
        const art = articles.find(a => a.id === node.id);
        tooltip.innerHTML = `
          <div class="ttp-cat" style="color:${node.color}">${categoryMap[node.category]?.[currentLang] || node.category}</div>
          <div class="ttp-title">${node.label}?</div>
        `;
        tooltip.style.left = (e.clientX + 12) + 'px';
        tooltip.style.top = (e.clientY - 10) + 'px';
        tooltip.classList.add('visible');
      }
    } else {
      kgState.hoverNode = null;
      tooltip?.classList.remove('visible');
    }

    // Dragging
    if (kgState.isDragging) {
      if (kgState.dragNode) {
        kgState.dragNode.x = pos.x;
        kgState.dragNode.y = pos.y;
        kgState.dragNode.vx = 0;
        kgState.dragNode.vy = 0;
      } else if (kgState._lastMouse) {
        kgState.transform.x += e.clientX - kgState._lastMouse.x;
        kgState.transform.y += e.clientY - kgState._lastMouse.y;
        kgState._lastMouse = { x: e.clientX, y: e.clientY };
      }
    }
  });

  // Mouse up
  window.addEventListener('mouseup', (e) => {
    if (kgState.isDragging && !kgState.dragNode && kgState._lastMouse) {
      // Pan end
    }
    const wasDraggingNode = kgState.dragNode;
    kgState.isDragging = false;
    kgState.dragNode = null;

    // If it was a click (not a real drag), navigate
    if (wasDraggingNode) {
      const pos = getPos(e);
      const dx = pos.x - wasDraggingNode.x;
      const dy = pos.y - wasDraggingNode.y;
      if (dx*dx + dy*dy < 25) {
        // Clicked - navigate to article
        toggleKnowledgeGraph();
        window.location.hash = 'article-' + wasDraggingNode.id;
      }
    }
  });
}

function startSimulation() {
  if (kgState.raf) cancelAnimationFrame(kgState.raf);

  function tick() {
    const nodes = kgState.nodes;
    const edges = kgState.edges;

    // Coulomb repulsion between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[j].x - nodes[i].x;
        const dy = nodes[j].y - nodes[i].y;
        const dist = Math.sqrt(dx*dx + dy*dy) || 1;
        const force = 800 / (dist * dist);
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        nodes[i].vx -= fx;
        nodes[i].vy -= fy;
        nodes[j].vx += fx;
        nodes[j].vy += fy;
      }
    }

    // Spring force on edges
    for (const e of edges) {
      const dx = e.target.x - e.source.x;
      const dy = e.target.y - e.source.y;
      const dist = Math.sqrt(dx*dx + dy*dy) || 1;
      const targetLen = 80;
      const k = 0.02 * e.weight;
      const force = (dist - targetLen) * k;
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      e.source.vx += fx;
      e.source.vy += fy;
      e.target.vx -= fx;
      e.target.vy -= fy;
    }

    // Center gravity
    for (const n of nodes) {
      n.vx += (0 - n.x) * 0.005;
      n.vy += (0 - n.y) * 0.005;
      // Damping (stronger to prevent oscillation)
      n.vx *= 0.7;
      n.vy *= 0.7;
      // Cap max velocity to prevent instability
      const maxV = 8;
      const v = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
      if (v > maxV) {
        n.vx = (n.vx / v) * maxV;
        n.vy = (n.vy / v) * maxV;
      }
      // Skip being moved if dragged
      if (n === kgState.dragNode) continue;
      n.x += n.vx;
      n.y += n.vy;
    }

    drawGraph();
    kgState.raf = requestAnimationFrame(tick);
  }

  tick();
}

function drawGraph() {
  const ctx = kgState.ctx;
  const canvas = kgState.canvas;
  if (!ctx || !canvas) return;

  const dpr = window.devicePixelRatio || 1;
  const w = canvas.width / dpr;
  const h = canvas.height / dpr;

  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.translate(kgState.transform.x, kgState.transform.y);
  ctx.scale(kgState.transform.k, kgState.transform.k);

  // Draw edges
  ctx.strokeStyle = currentTheme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 0.5;
  for (const e of kgState.edges) {
    ctx.beginPath();
    ctx.moveTo(e.source.x, e.source.y);
    ctx.lineTo(e.target.x, e.target.y);
    ctx.stroke();
  }

  // Draw nodes
  for (const n of kgState.nodes) {
    // Glow for nodes with callouts
    if (n.radius > 5) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.radius + 4, 0, Math.PI * 2);
      ctx.fillStyle = n.color + '22';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
    ctx.fillStyle = n.color;
    ctx.fill();

    // Highlights
    if (n === kgState.hoverNode) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  ctx.restore();
}

// ===== KNOWLEDGE GRAPH END =====
