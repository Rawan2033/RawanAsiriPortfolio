const $ = selector => document.querySelector(selector);
const theme = $('#theme');
function syncTheme() {
  applyTheme();
  theme.setAttribute('aria-pressed', document.documentElement.dataset.theme === 'dark');
}
syncTheme();
systemTheme.onchange = syncTheme;
theme.onclick = () => {
  preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', preference) } catch {}
  syncTheme();
};

const menu = $('#menu');
function markSection() {
  const hash = location.hash.startsWith('#project/') ? '#projects' : location.hash;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('#links').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (event.target !== menu) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

// Metadata is local plain text, including titles with ampersands.
const escapeText = value => String(value ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const orbitToggle = $('#orbit-toggle');
orbitToggle.onclick = () => {
  const paused = $('.orbit').classList.toggle('paused');
  orbitToggle.title = paused ? 'Play orbit' : 'Pause orbit';
  orbitToggle.setAttribute('aria-label', orbitToggle.title);
};

const skills = [
  ['Systems Analysis & Digital Transformation', 'Requirements Gathering & Analysis, Business Process Analysis, Process Mapping, Functional Requirements, System Workflows, Stakeholder Communication, Technical Documentation'],
  ['Artificial Intelligence & Machine Learning', 'Scikit-learn, XGBoost, LightGBM, SHAP, Predictive Modeling, LLM Applications'],
  ['Software Development & System Integration', 'Python, Java, JavaScript, FastAPI, React, Node.js, Flutter, REST APIs'],
  ['Data Analytics & Business Intelligence', 'SQL, Pandas, Tableau, Data Visualization, Data Modeling, Data Cleaning'],
  ['Cloud, Infrastructure & Databases', 'Google Cloud Platform (GCP), Docker, Terraform, MySQL, MongoDB, SQLite']
];
const chips = items => items.map(item => `<span>${escapeText(item)}</span>`).join('');
const toolsByGroup = [
  [],
  ['Scikit-learn', 'XGBoost'],
  ['React', 'Flutter', 'Python'],
  ['Pandas', 'Tableau'],
  ['Docker', 'Google Cloud', 'MySQL']
];
function skillIcons(i) {
  if (i === 0) return `<svg viewBox="0 0 96 36" width="96" height="36" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="2" y="10" width="21" height="16" rx="3"/><path d="M23 18h12l13-13 13 13-13 13-13-13M61 18h12m-5-5 5 5-5 5"/>
    <rect x="74" y="10" width="20" height="16" rx="3"/>
  </svg>`;
  return toolsByGroup[i].map(name => {
    const slug = name.toLowerCase().replace(/[- ]/g, '');
    return `<img src="assets/tool-${slug}.png" alt="${name}" title="${name}">`;
  }).join('');
}
const stack = $('#stack');
stack.innerHTML = skills.map(([name],i) =>
  `<button id="group-${i}" aria-controls="skills-${i}" aria-expanded="false">${escapeText(name)}</button>`
).join('') + '<div class="panels panel">' + skills.map(([name,list],i) =>
  `<div id="skills-${i}" role="region" aria-labelledby="group-${i}"><h3>${escapeText(name)}</h3><div class="chips">${chips(list.split(', '))}</div><div class="tool-row">${skillIcons(i)}</div></div>`
).join('') + '<p>Choose a category to see my skills.</p></div>';

const groups = [...stack.querySelectorAll('button')];
let pinned = 0;
function expand(active) {
  groups.forEach((button,i) => {
    button.setAttribute('aria-expanded', active === i);
    $('#skills-' + i).classList.toggle('visible', active === i);
  });
  $('.panels p').hidden = active !== -1;
}
expand(pinned);
groups.forEach((button,i) => {
  button.onpointerenter = event => {
    if (event.pointerType === 'mouse') expand(i);
  };
  button.onfocus = () => { if (button.matches(':focus-visible')) expand(i); };
  button.onclick = () => {
    pinned = pinned === i ? -1 : i;
    expand(pinned);
  };
});
stack.onpointerleave = event => {
  if (event.pointerType === 'mouse' && !stack.contains(document.activeElement)) expand(pinned);
};
stack.onfocusout = event => { if (!stack.contains(event.relatedTarget)) expand(pinned); };

const cards = $('#cards');
cards.innerHTML = projects.map(p => `
  <article>
    <img loading="lazy" class="cover" src="${p.cover}" alt="${escapeText(p.title)} overview">
    ${p.video ? `<button type="button" class="video" data-demo="${p.slug}" aria-haspopup="dialog" aria-label="Watch Demo for ${escapeText(p.title)}">Watch Demo</button>` : ''}
    <h3>${escapeText(p.title)}</h3>
    <p>${escapeText(p.summary)}</p>
    <div class="chips">${chips(p.tags)}</div>
    <a class="action" href="#project/${p.slug}" aria-label="View Use Case for ${escapeText(p.title)}">View Use Case</a>
  </article>`).join('');

const viewer = $('dialog');
let current, position, opener;
function showSlide(n) {
  const slide = current.slides[n];
  if (!slide) return;
  position = n;
  const launch = n === 0 && current.launch;
  const link = launch ? `<a class="action launch" href="${launch.url}" target="_blank" rel="noopener">${escapeText(launch.label)} <svg class="symbol" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 16 4H5M16 4v11"/></svg></a>` : '';
  if ($('#slide').contains(document.activeElement)) $('#next').focus({preventScroll:true});
  $('#slide').innerHTML = `<div class="art ${current.slug}"><img src="${slide.image}" alt="${escapeText(slide.alt)}" fetchpriority="high" draggable="false">${link}</div>`;
  $('#notes p').textContent = slide.transcript;
  $('#count').textContent = (n+1) + ' / ' + current.slides.length;
  $('#prev').setAttribute('aria-disabled', n === 0);
  $('#next').setAttribute('aria-disabled', n === current.slides.length-1);
  [...$('#index').children].forEach((button,i) => button.setAttribute('aria-current', i === n));
  $('.deck').scrollTop = 0;
}
let start;
$('#slide').addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, {passive:true});
$('#slide').addEventListener('touchend', event => {
  if (!start || event.touches.length || window.visualViewport?.scale > 1) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY)*1.5))
    showSlide(position + (dx < 0 ? 1 : -1));
  start = null;
});
const demo = $('#demo');
const player = $('#demo video');
let returnToDemo;
function releaseVideo() {
  player.pause();
  player.removeAttribute('src');
  player.load();
}
function closeDemo() {
  releaseVideo();
  demo.close();
  returnToDemo?.focus({preventScroll:true});
}
function leaveDemo() {
  closeDemo();
  if (history.state?.demo) history.back();
}
$('#end-demo').onclick = leaveDemo;
demo.oncancel = event => { event.preventDefault(); leaveDemo(); };
player.onerror = () => { if (player.hasAttribute('src')) $('#demo p').hidden = false; };
window.addEventListener('pagehide', releaseVideo);
window.addEventListener('pageshow', e => { if (e.persisted && demo.open) route(); });
cards.addEventListener('click', event => {
  const button = event.target.closest('button[data-demo]');
  if (!button) return;
  history.pushState({demo:button.dataset.demo}, '', '#demo/' + button.dataset.demo);
  route();
  player.play().catch(() => {}); // Native controls remain available if Safari declines playback.
});
function route() {
  const video = projects.find(p => p.video && location.hash === '#demo/' + p.slug && history.state?.demo === p.slug);
  if (video) {
    returnToDemo = cards.querySelector('[data-demo="' + video.slug + '"]');
    $('#demo-name').textContent = video.title;
    $('#demo p').hidden = true;
    player.src = video.video;
    demo.showModal();
    return;
  }
  if (demo.open) closeDemo();
  markSection();
  const p = projects.find(item => location.hash === '#project/' + item.slug);
  if (!p) {
    if (viewer.open) {
      viewer.close();
      opener.focus();
    }
    return;
  }
  current = p;
  opener = history.state?.fromSail ? document.getElementById("sail-case") : cards.querySelector('a[href="' + location.hash + '"]');
  $('#caseName').textContent = p.title;
  $('#notes').open = false;
  $('#index').replaceChildren(...p.slides.map((s,i) => {
    const button = document.createElement('button');
    button.textContent = i+1;
    button.setAttribute('aria-label', (i+1) + '. ' + s.alt);
    button.onclick = () => showSlide(i);
    return button;
  }));
  if (!viewer.open) viewer.showModal();
  showSlide(0);
}
document.querySelector("main").addEventListener("click", event => {
  const link = event.target.closest('a[href^="#project/"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({fromCards:true, fromSail:link.id === 'sail-case'}, '', link.hash);
  route();
});
function closeViewer() {
  if (history.state?.fromCards) history.back();
  else {
    history.replaceState(null, '', '#projects');
    route();
    opener.scrollIntoView({block:"center"});
  }
}
$('#closeCase').onclick = closeViewer;
viewer.oncancel = event => { event.preventDefault(); closeViewer(); };
$('#next').onclick = () => showSlide(position+1);
$('#prev').onclick = () => showSlide(position-1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(position + (event.key === 'ArrowRight' ? 1 : -1));
  }
  if (event.key === 'Tab') {
    const items = viewer.querySelectorAll('button,a,summary');
    const first = items[0], last = items[items.length-1];
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
};
window.addEventListener('hashchange', route);
route();

const header = $('header');
function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 0);
}
updateHeader();
window.addEventListener('scroll', updateHeader, {passive:true});

// Observe cards in their natural layout so later project rows wait for scrolling.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const items = document.querySelectorAll(
    'main section[id] > h2, .degree, .leadership, .features article, ' +
    '#stack > button, #stack > .panels, #cards article, ' +
    '#contact h2, .contact p, .contacts, #contact .bottom'
  );
  const nextStart = new WeakMap();
  const observer = new IntersectionObserver(entries => {
    const now = performance.now();
    const entering = entries.filter(entry => entry.isIntersecting)
      .sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
    for (const {target} of entering) {
      if (!target.classList.contains('reveal-pending')) continue;
      observer.unobserve(target);
      const section = target.closest('section, footer');
      const start = Math.max(now, nextStart.get(section) || 0);
      nextStart.set(section, start + 105);
      target.style.setProperty('--delay', (start - now) + 'ms');
      target.classList.replace('reveal-pending', 'revealed');
    }
  }, {rootMargin:'0px 0px -56px 0px'});

  function showNow(item) {
    observer.unobserve(item);
    item.classList.remove('reveal-pending', 'revealed');
    item.style.removeProperty('--delay');
  }

  // Skip only the landing viewport. Lower rows can still reveal independently.
  function showDestination() {
    const destination = document.querySelector('section:target, footer:target');
    if (!destination) return;
    const top = destination.getBoundingClientRect().top;
    for (const item of items) {
      if (destination.contains(item) && item.getBoundingClientRect().top - top < innerHeight) {
        showNow(item);
      }
    }
  }

  document.addEventListener('focusin', event => {
    const item = event.target.closest('.reveal-pending, .revealed');
    if (item) showNow(item);
  });
  document.addEventListener('animationend', event => {
    if (event.animationName === 'section-entry') showNow(event.target);
  });
  window.addEventListener('hashchange', showDestination);
  motion.addEventListener('change', () => items.forEach(showNow), {once:true});

  for (const item of items) {
    observer.observe(item);
    if (!item.matches(':focus-within')) item.classList.add('reveal-pending');
  }
  showDestination();
}
