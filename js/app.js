/* ==========================================================================
   SOWROV PASTA — Interactive Engine
   Zero dependencies. Features:
   - 2D-projected elliptical olive-wood turntable with drag, fling & snap
   - Canvas olive-oil vertical drip pour synchronized with CSS @property theme fade
   - Auto-fitted giant hero word with staggered letter-by-letter vertical roll
   - Majolica ceramic medallion motif swap (cobalt / terracotta)
   - Silver fork swing + 7 depth-layered parallax floating ingredients
   - Autoplay with graceful user-interaction pause (?autoplay=0 disables)
   - 10 stacking menu panels with scroll-driven plate lift/rotate/shrink
   - La Sala word-by-word illumination + infinite kitchen pass belt
   - La Tavola scroll-driven orbiting shared table + animated counting metrics
   - My Table Board drawer (attach selected plates directly to reservation)
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.SOWROV_DATA;
  const DISHES = DATA.dishes;
  const INGREDIENTS = DATA.ingredients;
  const N = DISHES.length;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(window.location.search);
  let autoplayEnabled = params.get('autoplay') !== '0' && !prefersReduced;

  /* ---------------- DOM References ---------------- */
  const header = document.getElementById('siteHeader');
  const hero = document.getElementById('hero');
  const oilCanvas = document.getElementById('oilPour');
  const oilCtx = oilCanvas.getContext('2d');
  const heroWord = document.getElementById('heroWord');
  const medallionEl = document.getElementById('medallion');
  const heroFork = document.getElementById('heroFork');
  const boardStage = document.getElementById('boardStage');
  const boardSurface = document.getElementById('boardSurface');
  const plateRing = document.getElementById('plateRing');
  const floatLayer = document.getElementById('floatLayer');
  const heroEyebrow = document.getElementById('heroEyebrow');
  const heroHeadline = document.getElementById('heroHeadline');
  const heroDesc = document.getElementById('heroDesc');
  const heroTags = document.getElementById('heroTags');
  const heroPrice = document.getElementById('heroPrice');
  const heroNewBadge = document.getElementById('heroNewBadge');
  const heroVerticalTag = document.getElementById('heroVerticalTag');
  const heroIngredients = document.getElementById('heroIngredients');
  const heroSeeBtn = document.getElementById('heroSeeBtn');
  const heroAddBtn = document.getElementById('heroAddBtn');
  const dishTabs = document.getElementById('dishTabs');
  const prevDishBtn = document.getElementById('prevDishBtn');
  const nextDishBtn = document.getElementById('nextDishBtn');

  const plateIndexEl = document.getElementById('plateIndex');
  const panelsStack = document.getElementById('panelsStack');
  const passTrack = document.getElementById('passTrack');
  const orbitPlatesEl = document.getElementById('orbitPlates');
  const tavolaStatsEl = document.getElementById('tavolaStats');
  const hoursList = document.getElementById('hoursList');

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const boardDrawer = document.getElementById('boardDrawer');
  const drawerBody = document.getElementById('drawerBody');
  const drawerTotal = document.getElementById('drawerTotal');
  const boardCount = document.getElementById('boardCount');
  const boardCountMobile = document.getElementById('boardCountMobile');
  const reserveForm = document.getElementById('reserveForm');
  const reserveStatus = document.getElementById('reserveStatus');
  const reserveBoardNote = document.getElementById('reserveBoardNote');
  const reserveBoardSummary = document.getElementById('reserveBoardSummary');
  const resDate = document.getElementById('resDate');
  const toastEl = document.getElementById('toast');

  /* ---------------- State ---------------- */
  let currentIndex = 0;
  let angle = 0;            // continuous turntable position in dish units (0..N)
  let targetAngle = 0;
  let velocity = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartAngle = 0;
  let lastDragX = 0;
  let lastDragT = 0;
  let medallionMode = '';
  let autoplayTimer = null;
  let toastTimer = null;
  let boardCart = loadBoard();

  /* ---------------- Helpers ---------------- */
  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
  }

  function loadBoard() {
    try {
      const raw = JSON.parse(localStorage.getItem('sowrov_board_v1') || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }

  function saveBoard() {
    try {
      localStorage.setItem('sowrov_board_v1', JSON.stringify(boardCart));
    } catch { /* ignore storage errors */ }
  }

  /* ---------------- Majolica Ceramic Medallion SVG ---------------- */
  function createMedallionSVG(motif) {
    const primary = motif === 'terracotta' ? '#B84422' : '#0C38B2';
    const secondary = motif === 'terracotta' ? '#E88A5E' : '#3C6CE0';
    const centerDot = motif === 'terracotta' ? '#F5C97B' : '#072270';
    let petals = '';
    for (let i = 0; i < 16; i++) {
      const deg = i * 22.5;
      petals += `
        <g transform="rotate(${deg} 200 200)">
          <path d="M200 28 C216 62 214 98 200 124 C186 98 184 62 200 28Z" fill="${i % 2 === 0 ? primary : secondary}" opacity="${i % 2 === 0 ? 0.94 : 0.74}"/>
          <circle cx="200" cy="48" r="4.5" fill="#FAF6EC"/>
          <path d="M200 132 L206 146 L200 158 L194 146Z" fill="${primary}"/>
          <circle cx="200" cy="18" r="3" fill="${primary}"/>
        </g>`;
    }
    return `
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="200" r="196" fill="#FAF6EC" stroke="${primary}" stroke-width="5"/>
        <circle cx="200" cy="200" r="186" fill="none" stroke="${primary}" stroke-width="1.5" stroke-dasharray="4 6"/>
        <circle cx="200" cy="200" r="168" fill="none" stroke="${secondary}" stroke-width="1"/>
        ${petals}
        <circle cx="200" cy="200" r="44" fill="#FAF6EC" stroke="${primary}" stroke-width="4"/>
        <circle cx="200" cy="200" r="32" fill="${primary}"/>
        <circle cx="200" cy="200" r="16" fill="${centerDot}"/>
      </svg>`;
  }

  function setMedallionMotif(motif) {
    if (medallionMode === motif) return;
    medallionMode = motif;
    medallionEl.innerHTML = createMedallionSVG(motif);
  }

  /* ---------------- Canvas Olive-Oil Pour Transition ---------------- */
  let pourAnim = null;

  function resizeOilCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = hero.getBoundingClientRect();
    oilCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    oilCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    oilCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function triggerOilPour(color, highlight) {
    if (prefersReduced) return;
    resizeOilCanvas();
    const w = hero.clientWidth;
    const h = hero.clientHeight;
    const cols = 11;
    const colW = w / cols + 14;
    const drips = Array.from({ length: cols }, (_, i) => ({
      x: i * (w / cols) - 7,
      w: colW,
      delay: Math.abs(i - (cols - 1) / 2) * 0.045 + Math.random() * 0.09,
      speed: 0.72 + Math.random() * 0.36
    }));

    const start = performance.now();
    const duration = 920;

    if (pourAnim) cancelAnimationFrame(pourAnim);

    function step(now) {
      const elapsed = (now - start) / duration;
      oilCtx.clearRect(0, 0, w, h);

      if (elapsed >= 1) {
        oilCtx.clearRect(0, 0, w, h);
        pourAnim = null;
        return;
      }

      const fade = elapsed > 0.72 ? 1 - (elapsed - 0.72) / 0.28 : 1;
      oilCtx.globalAlpha = Math.max(0, fade);

      drips.forEach((d) => {
        const local = Math.max(0, Math.min(1, (elapsed - d.delay) / 0.56));
        const eased = 1 - Math.pow(1 - local, 3);
        const dropH = eased * (h + 120) * d.speed;
        if (dropH <= 2) return;

        const r = Math.min(d.w * 0.5, dropH * 0.5);
        oilCtx.fillStyle = color;
        oilCtx.beginPath();
        oilCtx.moveTo(d.x, 0);
        oilCtx.lineTo(d.x + d.w, 0);
        oilCtx.lineTo(d.x + d.w, dropH - r);
        oilCtx.quadraticCurveTo(d.x + d.w, dropH, d.x + d.w * 0.5, dropH);
        oilCtx.quadraticCurveTo(d.x, dropH, d.x, dropH - r);
        oilCtx.closePath();
        oilCtx.fill();

        // Glossy specular oil highlight streak
        oilCtx.fillStyle = highlight;
        oilCtx.globalAlpha = 0.22 * fade;
        oilCtx.fillRect(d.x + d.w * 0.22, 0, Math.max(4, d.w * 0.14), Math.max(0, dropH - r));
        oilCtx.globalAlpha = Math.max(0, fade);
      });

      oilCtx.globalAlpha = 1;
      pourAnim = requestAnimationFrame(step);
    }

    pourAnim = requestAnimationFrame(step);
  }

  /* ---------------- Auto-Fitted Giant Word with Slot Roll ---------------- */
  function fitHeroWord(wordText) {
    const avail = Math.max(260, hero.clientWidth - Math.min(88, hero.clientWidth * 0.08));
    // Measure proportionally based on length (Anton ~0.48em avg glyph width)
    const len = wordText.length;
    const estWidthFactor = Math.max(0.41, 0.56 - (len > 8 ? (len - 8) * 0.025 : 0));
    const maxH = window.innerWidth <= 960 ? 88 : Math.min(hero.clientHeight * 0.24, 212);
    const size = Math.min(maxH, Math.max(52, avail / (len * estWidthFactor)));
    heroWord.style.fontSize = `${size.toFixed(1)}px`;
  }

  function renderHeroWord(wordText, animate = true) {
    fitHeroWord(wordText);
    const letters = wordText.split('');

    if (!animate || prefersReduced || !heroWord.children.length) {
      heroWord.innerHTML = letters
        .map((ch) => `<span class="letter-slot"><span class="letter-char">${ch}</span></span>`)
        .join('');
      return;
    }

    // Stagger roll-out old letters
    Array.from(heroWord.querySelectorAll('.letter-char')).forEach((el, idx) => {
      el.style.transitionDelay = `${idx * 22}ms`;
      el.classList.add('is-out');
    });

    setTimeout(() => {
      heroWord.innerHTML = letters
        .map((ch) => `<span class="letter-slot"><span class="letter-char is-enter">${ch}</span></span>`)
        .join('');
      // Force reflow so transition plays cleanly
      void heroWord.offsetWidth;
      Array.from(heroWord.querySelectorAll('.letter-char')).forEach((el, idx) => {
        el.style.transitionDelay = `${idx * 28}ms`;
        el.classList.remove('is-enter');
      });
    }, 170);
  }

  /* ---------------- Floating Cut-out Ingredients ---------------- */
  let floatNodes = [];

  function initFloats() {
    floatLayer.innerHTML = '';
    floatNodes = Array.from({ length: 7 }, (_, slot) => {
      const div = document.createElement('div');
      div.className = 'float-item';
      div.dataset.slot = String(slot);
      const img = document.createElement('img');
      img.alt = '';
      img.draggable = false;
      div.appendChild(img);
      floatLayer.appendChild(div);
      return { div, img };
    });
  }

  function updateFloats(dish, animate = true) {
    floatNodes.forEach(({ div, img }, slot) => {
      const key = dish.floats[slot] || dish.floats[0];
      const info = INGREDIENTS[key] || INGREDIENTS.basil;
      if (!animate || prefersReduced) {
        img.src = info.src;
        applyFloatTransform(div, slot);
        return;
      }
      div.classList.add('is-burst-out');
      setTimeout(() => {
        img.src = info.src;
        div.style.transitionDelay = `${slot * 32}ms`;
        div.classList.remove('is-burst-out');
        applyFloatTransform(div, slot);
      }, 150 + slot * 16);
    });
  }

  function applyFloatTransform(div, slot) {
    const cs = getComputedStyle(div);
    const depth = parseFloat(cs.getPropertyValue('--depth')) || 18;
    const rot = cs.getPropertyValue('--rot') || '0deg';
    const px = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--px')) || 0;
    const py = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--py')) || 0;
    const tx = px * depth;
    const ty = py * depth;
    div.style.transform = `translate(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px)) rotate(${rot})`;
  }

  function updateFloatParallax() {
    floatNodes.forEach(({ div }, slot) => {
      if (!div.classList.contains('is-burst-out')) {
        applyFloatTransform(div, slot);
      }
    });
  }

  /* ---------------- Build Plate Ring & Bottom Tabs ---------------- */
  let ringNodes = [];
  let tabNodes = [];

  function buildHeroCollections() {
    plateRing.innerHTML = '';
    dishTabs.innerHTML = '';

    ringNodes = DISHES.map((dish, idx) => {
      const el = document.createElement('div');
      el.className = 'ring-plate';
      el.setAttribute('aria-label', `${dish.word} — ${dish.name}`);
      const img = document.createElement('img');
      img.src = dish.plate;
      img.alt = dish.name;
      img.draggable = false;
      el.appendChild(img);
      el.addEventListener('click', () => {
        if (Math.abs(lastDragX - dragStartX) > 8) return;
        stopAutoplay();
        if (idx === currentIndex) {
          document.getElementById(`panel-${dish.id}`)?.scrollIntoView({ behavior: 'smooth' });
        } else {
          goToDish(idx);
        }
      });
      plateRing.appendChild(el);
      return el;
    });

    tabNodes = DISHES.map((dish, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dish-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      btn.innerHTML = `<span><span class="dish-tab-num">${dish.num}</span>${dish.word}</span>`;
      btn.addEventListener('click', () => {
        stopAutoplay();
        goToDish(idx);
      });
      dishTabs.appendChild(btn);
      return btn;
    });
  }

  /* ---------------- 2D-Projected Elliptical Turntable Math ---------------- */
  function layoutPlateRing() {
    const w = boardStage.clientWidth || 620;
    const h = boardStage.clientHeight || 280;
    const rx = w * 0.43;
    const ry = h * 0.24;

    for (let i = 0; i < N; i++) {
      let delta = i - angle;
      while (delta > N / 2) delta -= N;
      while (delta < -N / 2) delta += N;

      const theta = (delta / N) * Math.PI * 2;
      const x = Math.sin(theta) * rx;
      const depth = Math.cos(theta); // 1 = front active, -1 = far back
      const y = (depth - 0.16) * ry;

      const absD = Math.abs(delta);
      const scale = absD < 0.5
        ? 0.96 + (1 - absD / 0.5) * 0.22   // active hero plate ~1.18
        : Math.max(0.32, 0.72 - (absD - 0.5) * 0.16);

      // Show active + immediate flanking plates cleanly; fade distant rear plates so wood board & bowls shine!
      let opacity = 0;
      if (absD <= 1.25) {
        opacity = absD < 0.45 ? 1 : Math.max(0.72, 1 - (absD - 0.45) * 0.34);
      } else if (absD <= 2.35) {
        opacity = Math.max(0, 0.52 * (1 - (absD - 1.25) / 1.1));
      }

      const brightness = absD < 0.45 ? 1.03 : Math.max(0.56, 0.86 - absD * 0.1);
      const blur = absD > 0.65 ? Math.min(2.6, (absD - 0.65) * 1.4) : 0;
      const z = Math.round((depth + 1) * 100);
      const rot = (delta * -6).toFixed(1);

      const el = ringNodes[i];
      el.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)}) rotate(${rot}deg)`;
      el.style.opacity = opacity.toFixed(3);
      el.style.filter = `brightness(${brightness.toFixed(2)}) blur(${blur.toFixed(1)}px)`;
      el.style.zIndex = String(z);
      el.style.pointerEvents = opacity > 0.2 ? 'auto' : 'none';
      el.classList.toggle('is-active', absD < 0.45);
    }

    // Rotate olive-wood grain subtly with the turntable angle
    const deg = -(angle / N) * 360;
    boardSurface.style.setProperty('--board-rot', `${deg.toFixed(2)}deg`);
  }

  /* Animation Loop for Smooth Fling & Snap */
  function tickTurntable() {
    if (!isDragging) {
      if (Math.abs(velocity) > 0.001) {
        angle += velocity;
        targetAngle = angle;
        velocity *= 0.92;
        if (Math.abs(velocity) <= 0.008) {
          targetAngle = Math.round(angle);
          velocity = 0;
          const nextIdx = mod(Math.round(targetAngle), N);
          if (nextIdx !== currentIndex) applyDishThemeAndCopy(nextIdx, true);
        }
      } else {
        angle += (targetAngle - angle) * 0.11;
        if (Math.abs(targetAngle - angle) < 0.0008) angle = targetAngle;
      }
    }
    layoutPlateRing();
    requestAnimationFrame(tickTurntable);
  }

  /* ---------------- Apply Dish Theme & Copy ---------------- */
  function applyDishThemeAndCopy(idx, animate = true) {
    currentIndex = mod(idx, N);
    const dish = DISHES[currentIndex];
    const t = dish.theme;

    // Cross-fade registered CSS @property tokens
    const root = document.documentElement;
    root.style.setProperty('--bg', t.bg);
    root.style.setProperty('--ink', t.ink);
    root.style.setProperty('--word', t.word);
    root.style.setProperty('--muted', t.muted);
    root.style.setProperty('--hair', t.hair);
    root.style.setProperty('--btn-bg', t.btnBg);
    root.style.setProperty('--btn-ink', t.btnInk);
    root.style.setProperty('--accent', t.accent);

    hero.classList.toggle('is-light', Boolean(t.light));
    setMedallionMotif(t.medallion);

    // Trigger canvas olive-oil drip pour behind board
    if (animate) triggerOilPour(t.bg, t.oilHighlight);

    // Swing silver fork
    if (animate && !prefersReduced) {
      heroFork.classList.add('is-swing');
      setTimeout(() => heroFork.classList.remove('is-swing'), 420);
    }

    // Giant word slot-roll
    renderHeroWord(dish.word, animate);

    // Floating ingredients burst
    updateFloats(dish, animate);

    // Update left info stack
    heroEyebrow.querySelector('.eyebrow-num').textContent = dish.num;
    heroEyebrow.querySelector('.eyebrow-label').textContent = dish.eyebrow;

    if (animate && !prefersReduced) {
      heroHeadline.classList.add('is-swap');
      heroDesc.style.opacity = '0';
      setTimeout(() => {
        heroHeadline.innerHTML = dish.headline.replace(/\n/g, '<br>');
        heroDesc.textContent = dish.description;
        heroHeadline.classList.remove('is-swap');
        heroDesc.style.opacity = '1';
      }, 170);
    } else {
      heroHeadline.innerHTML = dish.headline.replace(/\n/g, '<br>');
      heroDesc.textContent = dish.description;
    }

    heroTags.innerHTML = dish.tags
      .map((tag, i) => `${i > 0 ? '<span class="tag-dot">·</span>' : ''}<span>${tag}</span>`)
      .join('');

    // Right info stack
    heroPrice.querySelector('span').textContent = dish.price;
    heroNewBadge.hidden = !dish.isNew;
    heroVerticalTag.textContent = dish.verticalTag;
    heroIngredients.innerHTML = dish.ingredientList
      .map((item) => {
        const meta = INGREDIENTS[item.key] || INGREDIENTS.basil;
        return `<li><img src="${meta.src}" alt="" /><span>${item.name}</span></li>`;
      })
      .join('');

    // Bottom selector tabs
    tabNodes.forEach((btn, i) => {
      const active = i === currentIndex;
      btn.classList.toggle('is-active', active);
      btn.classList.remove('is-autoplaying');
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active && autoplayEnabled) {
        void btn.offsetWidth;
        btn.classList.add('is-autoplaying');
      }
      if (active) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  function goToDish(idx, opts = { animate: true }) {
    const dest = mod(idx, N);
    // Rotate along shortest direction around turntable
    let diff = dest - mod(Math.round(targetAngle), N);
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    targetAngle = Math.round(targetAngle) + diff;
    applyDishThemeAndCopy(dest, opts.animate);
  }

  function startAutoplay() {
    clearInterval(autoplayTimer);
    if (!autoplayEnabled) return;
    autoplayTimer = setInterval(() => {
      goToDish(currentIndex + 1);
    }, 5200);
  }

  function stopAutoplay() {
    autoplayEnabled = false;
    clearInterval(autoplayTimer);
    tabNodes.forEach((btn) => btn.classList.remove('is-autoplaying'));
  }

  /* ---------------- Pointer Drag / Fling ---------------- */
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    isDragging = true;
    boardStage.classList.add('is-dragging');
    dragStartX = e.clientX;
    lastDragX = e.clientX;
    dragStartAngle = angle;
    lastDragT = performance.now();
    velocity = 0;
    stopAutoplay();
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX;
    const sensitivity = Math.max(120, boardStage.clientWidth * 0.24);
    angle = dragStartAngle - dx / sensitivity;
    targetAngle = angle;

    const now = performance.now();
    const dt = Math.max(8, now - lastDragT);
    velocity = -(e.clientX - lastDragX) / sensitivity * (16 / dt) * 0.45;
    lastDragX = e.clientX;
    lastDragT = now;
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    boardStage.classList.remove('is-dragging');
    if (Math.abs(velocity) < 0.045) {
      velocity = 0;
      targetAngle = Math.round(angle);
      const nextIdx = mod(Math.round(targetAngle), N);
      if (nextIdx !== currentIndex) applyDishThemeAndCopy(nextIdx, true);
    }
  }

  boardStage.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);

  /* Mouse parallax on floating ingredients */
  window.addEventListener('pointermove', (e) => {
    if (prefersReduced || window.scrollY > hero.clientHeight) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    document.documentElement.style.setProperty('--px', nx.toFixed(3));
    document.documentElement.style.setProperty('--py', ny.toFixed(3));
    updateFloatParallax();
  }, { passive: true });

  /* Arrow & keyboard controls */
  prevDishBtn.addEventListener('click', () => { stopAutoplay(); goToDish(currentIndex - 1); });
  nextDishBtn.addEventListener('click', () => { stopAutoplay(); goToDish(currentIndex + 1); });

  window.addEventListener('keydown', (e) => {
    if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'Escape') closeDrawer();
    if (window.scrollY > hero.clientHeight * 0.7) return;
    if (e.key === 'ArrowRight') { stopAutoplay(); goToDish(currentIndex + 1); }
    if (e.key === 'ArrowLeft') { stopAutoplay(); goToDish(currentIndex - 1); }
  });

  heroSeeBtn.addEventListener('click', () => {
    const dish = DISHES[currentIndex];
    document.getElementById(`panel-${dish.id}`)?.scrollIntoView({ behavior: 'smooth' });
  });

  heroAddBtn.addEventListener('click', () => {
    addToBoard(DISHES[currentIndex].id);
  });

  /* ---------------- Build Menu Index & 10 Stacking Panels ---------------- */
  function buildMenuSections() {
    plateIndexEl.innerHTML = DISHES.map((dish) => `
      <button type="button" class="index-card" data-id="${dish.id}" data-classic="${!dish.isNew}" data-new="${dish.isNew}" data-veg="${dish.vegetarian}" style="--card-bg:${dish.theme.bg}">
        <span class="index-card-swatch">
          <img src="${dish.plate}" alt="${dish.name}" width="44" height="44" loading="lazy" />
        </span>
        <span class="index-card-meta">
          <span class="index-card-num">${dish.num}${dish.isNew ? ' <span class="mini-new">NEW</span>' : ''}</span>
          <div class="index-card-name">${dish.word}</div>
          <div class="index-card-price">€${dish.price} · ${dish.name.split(' ')[0]}</div>
        </span>
      </button>
    `).join('');

    plateIndexEl.querySelectorAll('.index-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.getElementById(`panel-${card.dataset.id}`)?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Stacking panels
    panelsStack.innerHTML = DISHES.map((dish, idx) => {
      const f1 = INGREDIENTS[dish.panelFloats[0]] || INGREDIENTS.basil;
      const f2 = INGREDIENTS[dish.panelFloats[1]] || INGREDIENTS.parm;
      const t = dish.theme;
      const stroke = t.light ? 'rgba(26, 20, 14, 0.12)' : 'rgba(255, 255, 255, 0.12)';
      return `
        <article class="menu-panel${t.light ? ' is-light' : ''}" id="panel-${dish.id}" data-idx="${idx}"
          style="--p-bg:${t.bg}; --p-word:${t.word}; --p-ink:${t.ink}; --p-muted:${t.muted}; --p-hair:${t.hair}; --p-btn-bg:${t.btnBg}; --p-btn-ink:${t.btnInk}; --p-stroke:${stroke};">
          <div class="panel-watermark" aria-hidden="true">${dish.word}</div>
          <div class="panel-inner">
            <div class="panel-visual">
              <img src="${f1.src}" alt="" class="panel-float panel-float-1" width="136" height="136" loading="lazy" />
              <img src="${dish.plate}" alt="${dish.name}" class="panel-plate" width="560" height="560" loading="lazy" />
              <img src="${f2.src}" alt="" class="panel-float panel-float-2" width="124" height="124" loading="lazy" />
            </div>

            <div class="panel-copy">
              <div class="eyebrow panel-eyebrow">
                <span>${dish.num} / ${String(N).padStart(2, '0')} · ${dish.region}</span>
                ${dish.isNew ? '<span class="panel-new-pill">NEW HOUSE CREATION</span>' : ''}
              </div>
              <h3 class="panel-title">${dish.word}</h3>
              <p class="panel-subtitle">${dish.name}</p>
              <p class="panel-desc">${dish.description}</p>
              <div class="panel-price-row">
                <div class="panel-price"><sup>€</sup>${dish.price}</div>
                <span class="panel-tags">${dish.tags.join(' · ')}</span>
              </div>
              <div class="panel-actions">
                <a href="#visit" class="pill-btn pill-primary">RESERVE THIS PLATE</a>
                <button type="button" class="pill-btn pill-outline panel-turn-btn" data-turn="${idx}">TURN TO IT</button>
                <button type="button" class="pill-btn pill-outline panel-add-btn" data-add="${dish.id}">+ ADD TO BOARD</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');

    panelsStack.querySelectorAll('.panel-turn-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.turn, 10);
        stopAutoplay();
        hero.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => goToDish(idx), 280);
      });
    });

    panelsStack.querySelectorAll('.panel-add-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToBoard(btn.dataset.add));
    });

    // Filter pills for quick plate index
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        const mode = pill.dataset.filter;
        plateIndexEl.classList.toggle('is-filtered', mode !== 'all');
        plateIndexEl.querySelectorAll('.index-card').forEach((card) => {
          const show =
            mode === 'all' ||
            (mode === 'classic' && card.dataset.classic === 'true') ||
            (mode === 'new' && card.dataset.new === 'true') ||
            (mode === 'veg' && card.dataset.veg === 'true');
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ---------------- Build La Sala Pass Belt, Orbit Table & Stats ---------------- */
  function buildSalaAndTavola() {
    // Wrap words for scroll-linked illumination
    document.querySelectorAll('[data-words]').forEach((el) => {
      const words = el.dataset.words.split(' ');
      el.innerHTML = words.map((w) => `<span class="reveal-word">${w}</span>`).join('');
    });

    // Kitchen pass infinite ribbon (duplicated for seamless loop)
    const beltHTML = [...DISHES, ...DISHES].map((dish) => `
      <div class="pass-item" data-id="${dish.id}" title="Jump to ${dish.name}">
        <img src="${dish.plate}" alt="${dish.name}" width="180" height="180" loading="lazy" />
        <span>${dish.num} · ${dish.word}</span>
      </div>`).join('');
    passTrack.innerHTML = beltHTML;
    passTrack.querySelectorAll('.pass-item').forEach((item) => {
      item.addEventListener('click', () => {
        document.getElementById(`panel-${item.dataset.id}`)?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Orbiting 10 plates around shared olive-wood table (absolute % relative to .orbit-table!)
    const radiusPct = 38;
    orbitPlatesEl.innerHTML = DISHES.map((dish, i) => {
      const theta = (i / N) * Math.PI * 2 - Math.PI / 2;
      const leftPct = 50 + Math.cos(theta) * radiusPct;
      const topPct = 50 + Math.sin(theta) * radiusPct;
      return `
        <div class="orbit-plate" style="left: ${leftPct.toFixed(2)}%; top: ${topPct.toFixed(2)}%;">
          <img src="${dish.plate}" alt="${dish.name}" width="120" height="120" loading="lazy" />
        </div>`;
    }).join('');

    // Counting stats
    tavolaStatsEl.innerHTML = DATA.stats.map((st, idx) => `
      <div class="stat-item">
        <div class="stat-num" data-stat-idx="${idx}">${st.prefix}${st.from}${st.suffix}</div>
        <div class="stat-label">${st.label}</div>
      </div>`).join('');

    // Hours
    hoursList.innerHTML = DATA.brand.hours
      .map((h) => `<li><span>${h.day}</span><span>${h.time}</span></li>`)
      .join('');
  }

  /* ---------------- Scroll-Linked Scenes ---------------- */
  let statsCounted = false;
  const panelNodes = () => Array.from(panelsStack.querySelectorAll('.menu-panel'));

  function animateStats() {
    if (statsCounted) return;
    statsCounted = true;
    DATA.stats.forEach((st, idx) => {
      const el = tavolaStatsEl.querySelector(`[data-stat-idx="${idx}"]`);
      if (!el) return;
      if (prefersReduced || st.from === st.target) {
        el.textContent = `${st.prefix}${st.target}${st.suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 1250;
      function frame(now) {
        const p = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        const val = Math.round(st.from + (st.target - st.from) * ease);
        el.textContent = `${st.prefix}${val}${st.suffix}`;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  function onScroll() {
    const sy = window.scrollY;
    const vh = window.innerHeight;

    // Header frosty transition once scrolling down (early threshold on mobile!)
    const scrollThresh = window.innerWidth <= 960 ? 52 : Math.max(120, hero.clientHeight - 160);
    header.classList.toggle('is-scrolled', sy > scrollThresh);

    // Stacking menu panels: subtly lift/rotate/shrink covered plates
    if (!prefersReduced && window.innerWidth > 960) {
      const panels = panelNodes();
      panels.forEach((p, idx) => {
        const next = panels[idx + 1];
        if (!next) return;
        const nextRect = next.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(1, 1 - nextRect.top / vh));
        const plate = p.querySelector('.panel-plate');
        const f1 = p.querySelector('.panel-float-1');
        const f2 = p.querySelector('.panel-float-2');
        if (plate) {
          plate.style.transform = `translateY(${(-overlap * 48).toFixed(1)}px) scale(${(1 - overlap * 0.14).toFixed(3)}) rotate(${(overlap * 14).toFixed(1)}deg)`;
        }
        if (f1) f1.style.transform = `translateY(${(-overlap * 68).toFixed(1)}px) rotate(${(-16 - overlap * 20).toFixed(1)}deg)`;
        if (f2) f2.style.transform = `translateY(${(-overlap * 56).toFixed(1)}px) rotate(${(18 + overlap * 24).toFixed(1)}deg)`;
      });
    }

    // La Sala word-by-word illumination
    const salaEl = document.getElementById('sala');
    if (salaEl) {
      const rect = salaEl.getBoundingClientRect();
      const prog = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.72)));
      const words = salaEl.querySelectorAll('.reveal-word');
      words.forEach((w, i) => {
        const threshold = (i / Math.max(1, words.length)) * 0.86;
        w.classList.toggle('is-lit', prog >= threshold);
      });
    }

    // La Tavola scroll-driven plate orbit + stats trigger
    const tavolaEl = document.getElementById('tavola');
    if (tavolaEl) {
      const rect = tavolaEl.getBoundingClientRect();
      if (rect.top < vh * 1.1 && rect.bottom > -100) {
        const prog = (vh - rect.top) / (vh + rect.height);
        const orbitDeg = prog * 190 - 20;
        orbitPlatesEl.style.transform = `rotate(${orbitDeg.toFixed(1)}deg)`;
        orbitPlatesEl.querySelectorAll('img').forEach((img) => {
          img.style.transform = `rotate(${(-orbitDeg).toFixed(1)}deg)`;
        });
      }
      if (rect.top < vh * 0.65) {
        animateStats();
      }
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    resizeOilCanvas();
    fitHeroWord(DISHES[currentIndex].word);
    layoutPlateRing();
  });

  /* ---------------- My Table Board Drawer & Presets ---------------- */
  function getCartCount() {
    return Object.values(boardCart).reduce((acc, q) => acc + q, 0);
  }

  function getCartTotal() {
    return Object.entries(boardCart).reduce((sum, [id, q]) => {
      const dish = DISHES.find((d) => d.id === id);
      return sum + (dish ? dish.price * q : 0);
    }, 0);
  }

  function addToBoard(id) {
    const dish = DISHES.find((d) => d.id === id);
    if (!dish) return;
    boardCart[id] = (boardCart[id] || 0) + 1;
    saveBoard();
    renderBoardUI(true);
    showToast(`Added ${dish.word} to your board`);
  }

  function changeQty(id, delta) {
    const next = (boardCart[id] || 0) + delta;
    if (next <= 0) delete boardCart[id];
    else boardCart[id] = next;
    saveBoard();
    renderBoardUI(false);
  }

  function applyPreset(preset) {
    if (preset === 'new4') {
      DISHES.filter((d) => d.isNew).forEach((d) => { boardCart[d.id] = Math.max(1, boardCart[d.id] || 0); });
      showToast('Added all 4 new creations to your board');
    } else if (preset === 'classics6') {
      DISHES.filter((d) => !d.isNew).forEach((d) => { boardCart[d.id] = Math.max(1, boardCart[d.id] || 0); });
      showToast('Added the Classic 6 board');
    } else if (preset === 'all10') {
      DISHES.forEach((d) => { boardCart[d.id] = 1; });
      showToast('Added all 10 pasta worlds');
    }
    saveBoard();
    renderBoardUI(true);
    openDrawer();
  }

  function renderBoardUI(bump = false) {
    const count = getCartCount();
    boardCount.textContent = String(count);
    boardCountMobile.textContent = String(count);
    if (bump) {
      boardCount.classList.remove('is-bump');
      void boardCount.offsetWidth;
      boardCount.classList.add('is-bump');
      setTimeout(() => boardCount.classList.remove('is-bump'), 300);
    }

    const entries = Object.entries(boardCart).filter(([id, q]) => q > 0 && DISHES.some((d) => d.id === id));
    if (!entries.length) {
      drawerBody.innerHTML = `
        <div class="drawer-empty">
          <p>Your olive-wood board is empty.</p>
          <span>Choose four plates, six classics or all ten.</span>
        </div>`;
      reserveBoardNote.hidden = true;
    } else {
      drawerBody.innerHTML = entries.map(([id, q]) => {
        const d = DISHES.find((x) => x.id === id);
        return `
          <div class="drawer-row" style="--row-bg:${d.theme.bg}">
            <div class="drawer-row-thumb"><img src="${d.plate}" alt="${d.name}" /></div>
            <div>
              <div class="drawer-row-title">${d.word}</div>
              <div class="drawer-row-sub">€${d.price} each · ${d.name}</div>
            </div>
            <div class="drawer-qty">
              <button type="button" class="qty-btn" data-id="${d.id}" data-d="-1" aria-label="Remove one ${d.word}">−</button>
              <span>${q}</span>
              <button type="button" class="qty-btn" data-id="${d.id}" data-d="1" aria-label="Add one ${d.word}">+</button>
            </div>
          </div>`;
      }).join('');

      drawerBody.querySelectorAll('.qty-btn').forEach((b) => {
        b.addEventListener('click', () => changeQty(b.dataset.id, parseInt(b.dataset.d, 10)));
      });

      const summary = entries.map(([id, q]) => {
        const d = DISHES.find((x) => x.id === id);
        return `${q}× ${d.word}`;
      }).join(', ');
      reserveBoardSummary.textContent = `${summary} — €${getCartTotal()}`;
      reserveBoardNote.hidden = false;
    }

    drawerTotal.textContent = `€${getCartTotal()}`;
  }

  function openDrawer() {
    boardDrawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    boardDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    boardDrawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    boardDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.board-open-btn, #buildBoardBtn').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      openDrawer();
    });
  });

  document.getElementById('closeBoardBtn').addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  document.getElementById('clearBoardBtn').addEventListener('click', () => {
    boardCart = {};
    saveBoard();
    renderBoardUI(false);
  });

  document.getElementById('attachBoardBtn').addEventListener('click', () => {
    closeDrawer();
    history.replaceState(null, '', '#visit');
    document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
    if (getCartCount() > 0) showToast('Board attached to your table request');
  });

  /* Mobile Nav */
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
  });
  mobileNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  /* Back to Top */
  document.getElementById('backToTop').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* Reservation Form Demo */
  const today = new Date();
  today.setDate(today.getDate() + 1);
  resDate.value = today.toISOString().split('T')[0];

  reserveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('resName').value.trim();
    const date = resDate.value;
    const guests = document.getElementById('resGuests').value;
    const time = document.getElementById('resTime').value;

    if (!name) {
      reserveStatus.textContent = 'Please leave your name so we can set your seat.';
      document.getElementById('resName').focus();
      return;
    }

    const boardNote = getCartCount() > 0
      ? ` Your board (${getCartCount()} plates, €${getCartTotal()}) is noted.`
      : '';

    reserveStatus.textContent = `Grazie, ${name} — table for ${guests} held on ${date} at ${time}.${boardNote} (Demo reservation)`;
    showToast(`Table held for ${name}`);
  });

  /* ---------------- Boot ---------------- */
  resizeOilCanvas();
  initFloats();
  buildHeroCollections();
  buildMenuSections();
  buildSalaAndTavola();
  renderBoardUI(false);
  applyDishThemeAndCopy(0, false);
  layoutPlateRing();
  onScroll();
  requestAnimationFrame(tickTurntable);
  startAutoplay();
})();
