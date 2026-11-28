/* ═══════════════════════════════════════════════════
   FreeModel Clone — app.js
   ═══════════════════════════════════════════════════ */

// ── Theme toggle ──────────────────────────────────────
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const iconMoon = themeBtn?.querySelector('.icon-moon');
const iconSun  = themeBtn?.querySelector('.icon-sun');

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('fm-theme', theme);
  if (iconMoon && iconSun) {
    iconMoon.style.display = theme === 'dark'  ? 'block' : 'none';
    iconSun.style.display  = theme === 'light' ? 'block' : 'none';
  }
}

function toggleTheme() {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
}

applyTheme(localStorage.getItem('fm-theme') || 'dark');


// ── Mobile drawer ─────────────────────────────────────
const drawer    = document.getElementById('mobileDrawer');
const hamburger = document.getElementById('hamburger');

function toggleMenu() {
  const open = drawer.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
}

document.addEventListener('click', e => {
  if (!drawer.contains(e.target) && !hamburger.contains(e.target)) {
    drawer.classList.remove('open');
  }
});


// ── Search overlay ────────────────────────────────────
const searchOverlay = document.getElementById('searchOverlay');
const searchInput   = document.getElementById('searchInput');

function toggleSearch() {
  const isOpen = searchOverlay.classList.toggle('open');
  if (isOpen) setTimeout(() => searchInput?.focus(), 50);
}
function closeSearch() {
  searchOverlay.classList.remove('open');
}
function closeSearchOnBg(e) {
  if (e.target === searchOverlay) closeSearch();
}

document.addEventListener('keydown', e => {
  if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && !searchOverlay.classList.contains('open')) {
    e.preventDefault();
    toggleSearch();
  }
  if (e.key === 'Escape') closeSearch();
});


// ── Hero rotating text ────────────────────────────────
const phrases = [
  'coding agents.',
  'chatbots.',
  'RAG pipelines.',
  'vision apps.',
  'batch jobs.',
];
let phraseIdx = 0;
const rotEl = document.getElementById('rotatingText');

function rotatePhrases() {
  if (!rotEl) return;
  rotEl.style.opacity = '0';
  rotEl.style.transform = 'translateY(10px)';
  setTimeout(() => {
    phraseIdx = (phraseIdx + 1) % phrases.length;
    rotEl.textContent = phrases[phraseIdx];
    rotEl.style.transition = 'opacity .4s ease, transform .4s ease';
    rotEl.style.opacity = '1';
    rotEl.style.transform = 'translateY(0)';
  }, 300);
}

if (rotEl) {
  rotEl.style.transition = 'opacity .4s ease, transform .4s ease';
  setInterval(rotatePhrases, 2800);
}


// ── Dot-grid canvas ───────────────────────────────────
const canvas = document.getElementById('dotGrid');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let mouse = { x: -9999, y: -9999 };

  function resizeCanvas() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  document.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function drawDots() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const gap = 28, r = 1.5;
    const cols = Math.ceil(canvas.width  / gap);
    const rows = Math.ceil(canvas.height / gap);

    for (let col = 0; col <= cols; col++) {
      for (let row = 0; row <= rows; row++) {
        const x = col * gap;
        const y = row * gap;
        const dist = Math.hypot(x - mouse.x, y - mouse.y);
        const glow = Math.max(0, 1 - dist / 160);
        const alpha = 0.18 + glow * 0.5;
        ctx.beginPath();
        ctx.arc(x, y, r + glow * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(160,160,220,${alpha})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(drawDots);
  }
  drawDots();
}


// ── Agent code switcher ───────────────────────────────
const agentConfigs = {
  cursor: {
    filename: 'cursor — settings.json',
    code: `<span class="c-punc">{</span>
  <span class="c-str">"openaiBaseUrl"</span>: <span class="c-str">"https://freemodel.in/v1"</span>,
  <span class="c-str">"openaiApiKey"</span>: <span class="c-str">"your-api-key"</span>,
  <span class="c-str">"model"</span>: <span class="c-str">"claude-opus-5-5"</span>
<span class="c-punc">}</span>`,
  },
  cline: {
    filename: 'cline — config.json',
    code: `<span class="c-punc">{</span>
  <span class="c-str">"apiProvider"</span>: <span class="c-str">"openai-compatible"</span>,
  <span class="c-str">"baseUrl"</span>: <span class="c-str">"https://freemodel.in/v1"</span>,
  <span class="c-str">"apiKey"</span>: <span class="c-str">"your-api-key"</span>,
  <span class="c-str">"model"</span>: <span class="c-str">"gpt-6.2-astra"</span>
<span class="c-punc">}</span>`,
  },
  claude: {
    filename: 'claude — .claude.json',
    code: `<span class="c-punc">{</span>
  <span class="c-str">"api_url"</span>: <span class="c-str">"https://freemodel.in/v1"</span>,
  <span class="c-str">"api_key"</span>: <span class="c-str">"your-api-key"</span>,
  <span class="c-str">"model"</span>: <span class="c-str">"claude-haiku-5.5"</span>
<span class="c-punc">}</span>`,
  },
  aider: {
    filename: 'aider — .aider.conf.yml',
    code: `<span class="c-id">openai-api-base</span>: <span class="c-str">https://freemodel.in/v1</span>
<span class="c-id">openai-api-key</span>: <span class="c-str">your-api-key</span>
<span class="c-id">model</span>: <span class="c-str">deepseek-v4.1-flash-1017</span>`,
  },
};

function switchAgent(key) {
  const cfg = agentConfigs[key];
  if (!cfg) return;
  document.getElementById('agentFilename').textContent = cfg.filename;
  document.getElementById('agentCode').innerHTML = cfg.code;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip-active'));
  event.currentTarget.classList.add('chip-active');
}


// ── Scroll reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal-section').forEach(el => revealObserver.observe(el));


// ── Keyboard shortcuts ────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    toggleSearch();
  }
});
