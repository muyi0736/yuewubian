/* ==========================================================================
   月无边 · 月月的小站 — interactions
   ========================================================================== */
(() => {
  'use strict';

  window.__yueReady = true;
  const doc = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const storage = {
    get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* private mode */ } },
  };

  /* ---------- header on scroll ---------- */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile navigation ---------- */
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const closeNav = () => {
    if (!doc.classList.contains('nav-open')) return;
    doc.classList.remove('nav-open');
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '打开导航菜单');
    }
  };
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const open = doc.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    });
    siteNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeNav();
    }, { passive: true });
  }

  /* ---------- little star field ---------- */
  const starField = document.getElementById('stars');
  if (starField) {
    const colors = ['#ffffff', '#ffffff', '#ffffff', '#dfe5ff', '#f1deac', '#c8cbff'];
    const frag = document.createDocumentFragment();
    const count = window.innerWidth < 700 ? 46 : 86;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('span');
      const size = Math.random() < .82 ? (Math.random() * 1.5 + .8) : (Math.random() * 1.5 + 1.7);
      star.className = 'star';
      star.style.left = (Math.random() * 100).toFixed(2) + '%';
      star.style.top = (Math.random() * 88).toFixed(2) + '%';
      star.style.width = size.toFixed(2) + 'px';
      star.style.height = size.toFixed(2) + 'px';
      star.style.setProperty('--c', colors[Math.floor(Math.random() * colors.length)]);
      star.style.setProperty('--dur', (2.6 + Math.random() * 4.5).toFixed(2) + 's');
      star.style.setProperty('--delay', (-Math.random() * 6).toFixed(2) + 's');
      star.style.opacity = (0.3 + Math.random() * 0.6).toFixed(2);
      frag.appendChild(star);
    }
    starField.appendChild(frag);
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  reveals.forEach((el) => {
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
    const order = Math.max(0, siblings.indexOf(el));
    el.style.setProperty('--reveal-i', String(Math.min(order, 5)));
  });

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.02, rootMargin: '0px 0px -7% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- highlight the current nav item ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const linkById = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = ['about', 'study', 'stickers', 'faq', 'find']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((a) => a.removeAttribute('aria-current'));
    const link = linkById.get(id);
    if (link) link.setAttribute('aria-current', 'location');
  };

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- sticker gallery: filters + lightbox ---------- */
  const stickers = Array.from(document.querySelectorAll('.sticker'));
  const stickerFilters = Array.from(document.querySelectorAll('.sticker-filter'));
  const stickerVisible = document.getElementById('sticker-visible');
  const dialog = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbEn = document.getElementById('lightbox-en');
  const lbCurrent = document.getElementById('lightbox-current');
  const lbTotal = document.getElementById('lightbox-total');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  let activeStickers = stickers.slice();
  let current = 0;

  const pad2 = (n) => String(n).padStart(2, '0');

  function paintSticker(index) {
    if (!activeStickers.length) return;
    current = (index + activeStickers.length) % activeStickers.length;
    const el = activeStickers[current];
    const slug = el.dataset.sticker;
    const title = el.dataset.title || el.querySelector('.sticker-name')?.textContent || '';
    const en = el.dataset.en || '';
    lbImg.src = 'assets/stickers/' + slug + '-lg.webp';
    lbImg.alt = '月月表情包：' + title;
    lbTitle.textContent = title;
    lbEn.textContent = en;
    lbCurrent.textContent = pad2(current + 1);
    if (lbTotal) lbTotal.textContent = pad2(activeStickers.length);
  }

  function openLightbox(index) {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    paintSticker(index);
    if (!dialog.open) {
      dialog.classList.remove('is-pop');
      // force reflow so the pop animation can replay
      void dialog.offsetWidth;
      dialog.classList.add('is-pop');
      dialog.showModal();
      doc.classList.add('no-scroll');
    }
  }

  function closeLightbox() {
    if (dialog && dialog.open) dialog.close();
  }

  function applyStickerFilter(filter) {
    activeStickers = stickers.filter((el) => filter === 'all' || el.dataset.category === filter);
    stickers.forEach((el) => { el.hidden = !activeStickers.includes(el); });
    stickerFilters.forEach((btn) => {
      btn.setAttribute('aria-pressed', String((btn.dataset.filter || 'all') === filter));
    });
    if (stickerVisible) stickerVisible.textContent = String(activeStickers.length);
    if (dialog && dialog.open) closeLightbox();
    current = 0;
  }

  if (dialog && stickers.length) {
    stickers.forEach((el) => {
      el.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const index = activeStickers.indexOf(el);
        if (index < 0) return;
        event.preventDefault();
        openLightbox(index);
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => paintSticker(current - 1));
    lbNext.addEventListener('click', () => paintSticker(current + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (!dialog.open) return;
      if (event.key === 'ArrowLeft') { event.preventDefault(); paintSticker(current - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); paintSticker(current + 1); }
    });

    dialog.addEventListener('close', () => {
      doc.classList.remove('no-scroll');
    });
  }

  if (stickerFilters.length) {
    stickerFilters.forEach((btn) => {
      btn.addEventListener('click', () => applyStickerFilter(btn.dataset.filter || 'all'));
    });
  }
  if (stickerVisible) stickerVisible.textContent = String(stickers.length);
  if (lbTotal) lbTotal.textContent = pad2(stickers.length);

  /* ---------- random sticker ---------- */
  const randomBtn = document.getElementById('random-sticker');
  if (randomBtn && stickers.length) {
    let shakeTimer = 0;
    const triggerRandom = () => {
      if (!activeStickers.length) return;
      let index = Math.floor(Math.random() * activeStickers.length);
      if (activeStickers.length > 1 && dialog && dialog.open && index === current) {
        index = (index + 1) % activeStickers.length;
      }
      randomBtn.classList.remove('is-shaking');
      clearTimeout(shakeTimer);
      openLightbox(index);
    };
    const startShake = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      randomBtn.classList.add('is-shaking');
      clearTimeout(shakeTimer);
      shakeTimer = setTimeout(triggerRandom, 520);
    };
    const cancelShake = () => {
      if (!randomBtn.classList.contains('is-shaking')) return;
      randomBtn.classList.remove('is-shaking');
      clearTimeout(shakeTimer);
    };
    randomBtn.addEventListener('pointerdown', startShake);
    randomBtn.addEventListener('pointerup', cancelShake);
    randomBtn.addEventListener('pointerleave', cancelShake);
    randomBtn.addEventListener('pointercancel', cancelShake);
    randomBtn.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); triggerRandom(); }
    });
  }

  /* ---------- copy QQ group number + toast ---------- */
  const toast = document.getElementById('toast');
  let toastTimer = 0;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-show'), 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fall through to the legacy path */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }

  const copyQq = document.getElementById('copy-qq');
  if (copyQq) {
    copyQq.addEventListener('click', async () => {
      const number = copyQq.dataset.copy || '1021181385';
      const ok = await copyText(number);
      showToast(ok ? '群号已复制：' + number : '复制失败，请手动记下群号 ' + number);
    });
  }

  /* ========================================================================
     秘密小屋：推门、月亮碎片、翻面卡片、星屑、彩蛋
     ======================================================================== */

  /* ---------- the door ---------- */
  const doorStage = document.getElementById('door-stage');
  const doorBtn = document.getElementById('door-open');
  const DOOR_KEY = 'yue-door-open';
  const doorWasOpened = storage.get(DOOR_KEY) === true;
  const openDoor = (persist) => {
    if (!doorStage) return;
    doorStage.classList.add('is-door-open');
    doc.classList.add('is-door-open');
    const frag = document.querySelector('.fragment-door');
    if (frag && !frag.classList.contains('is-found')) frag.hidden = false;
    if (persist) storage.set(DOOR_KEY, true);
    window.setTimeout(() => { const a = document.querySelector('.hero-actions .btn'); if (a) a.focus({ preventScroll: true }); }, 900);
  };
  if (doorStage) {
    if (doorWasOpened || reduceMotion) openDoor(false);
    if (doorBtn) {
      doorBtn.addEventListener('click', () => openDoor(true));
      doorBtn.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDoor(true); }
      });
    }
    // moon + stars follow the pointer a little
    const moon = doorStage.querySelector('.door-moon');
    const stars = doorStage.querySelectorAll('.door-star');
    let raf = 0, px = 0, py = 0;
    if (finePointer && !reduceMotion) {
      doorStage.addEventListener('pointermove', (event) => {
        const r = doorStage.getBoundingClientRect();
        px = (event.clientX - r.left) / r.width - 0.5;
        py = (event.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0;
          if (moon) moon.style.transform = `translate(${px * 14}px, ${py * 10}px) rotate(${px * 12}deg)`;
          stars.forEach((s, i) => { const k = i ? -10 : 12; s.style.translate = `${px * k}px ${py * k * .6}px`; });
        });
      });
    }
  }

  /* ---------- moon hunt ---------- */
  const HUNT_KEY = 'yue-moon-hunt';
  const TOTAL = 7;
  const huntState = new Set(Array.isArray(storage.get(HUNT_KEY)) ? storage.get(HUNT_KEY) : []);
  const huntBadge = document.getElementById('moon-hunt');
  const huntFound = document.getElementById('moon-found');
  const huntReset = document.getElementById('hunt-reset');
  const fullmoon = document.getElementById('fullmoon');
  const fullmoonClose = document.getElementById('fullmoon-close');
  const fullmoonSticker = fullmoon && fullmoon.querySelector('.fullmoon-sticker');
  let audioCtx = null;
  const chime = () => {
    if (reduceMotion) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t = audioCtx.currentTime;
      [880, 1320].forEach((freq, i) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        g.gain.setValueAtTime(0, t + i * 0.08);
        g.gain.linearRampToValueAtTime(0.06, t + i * 0.08 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 0.5);
        o.connect(g).connect(audioCtx.destination);
        o.start(t + i * 0.08); o.stop(t + i * 0.08 + 0.55);
      });
    } catch (_) { /* audio unavailable */ }
  };
  const paintHunt = () => {
    if (huntFound) huntFound.textContent = String(huntState.size);
    if (huntBadge) huntBadge.classList.toggle('is-done', huntState.size >= TOTAL);
    if (huntReset) huntReset.hidden = huntState.size === 0;
  };
  const showFullMoon = () => {
    if (!fullmoon) return;
    document.body.classList.remove('is-fullmoon');
    void document.body.offsetWidth;
    document.body.classList.add('is-fullmoon');
    if (fullmoonSticker) {
      const slug = 'bunny';
      fullmoonSticker.src = 'assets/stickers/' + slug + '-lg.webp';
      fullmoonSticker.alt = '月月的隐藏表情包';
    }
    fullmoon.hidden = false;
    doc.classList.add('no-scroll');
    if (fullmoonClose) fullmoonClose.focus();
  };
  const closeFullMoon = () => {
    if (!fullmoon) return;
    fullmoon.hidden = true;
    doc.classList.remove('no-scroll');
  };
  const collect = (id, el) => {
    if (huntState.has(id)) return false;
    huntState.add(id);
    storage.set(HUNT_KEY, [...huntState]);
    if (el) {
      el.classList.add('is-found');
      if (el.tagName === 'BUTTON') el.setAttribute('aria-label', '已拾起月亮碎片');
      window.setTimeout(() => { el.hidden = true; }, 700);
    }
    if (huntBadge) {
      huntBadge.classList.remove('is-pulse');
      void huntBadge.offsetWidth;
      huntBadge.classList.add('is-pulse');
    }
    paintHunt();
    chime();
    if (huntState.size >= TOTAL) {
      showToast('七颗月亮都找到了 ✦');
      window.setTimeout(showFullMoon, 900);
    } else {
      showToast(`拾到一颗月亮碎片 · ${huntState.size} / ${TOTAL}`);
    }
    return true;
  };
  // restore already-collected fragments on load
  document.querySelectorAll('[data-fragment]').forEach((el) => {
    if (huntState.has(el.dataset.fragment)) el.hidden = true;
  });
  paintHunt();
  if (huntState.size >= TOTAL && huntReset) huntReset.hidden = false;

  document.querySelectorAll('button[data-fragment]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      collect(btn.dataset.fragment, btn);
    });
  });
  // hooray: tap three times
  const hooray = document.querySelector('[data-hunt="hooray"]');
  if (hooray) {
    let taps = 0, tapTimer = 0;
    hooray.addEventListener('click', (event) => {
      if (huntState.has('hooray')) return; // already found: behave like a normal sticker
      // Until the moon is found, hooray is a tap counter, not a lightbox trigger,
      // so the modal never swallows the 2nd/3rd tap.
      event.preventDefault();
      event.stopImmediatePropagation();
      taps += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 1600);
      if (taps >= 3) {
        taps = 0;
        collect('hooray', null);
        return;
      }
      if (taps === 1) showToast('再点两下「好耶」试试');
      else showToast('再点一下「好耶」…');
      // a tiny bounce so the tap feels registered
      hooray.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }],
        { duration: 260, easing: 'ease-out' }
      );
    }, true); // capture: run before the sticker lightbox handler
  }
  // sticker filter: cheer reveals one
  const cheerFilter = document.querySelector('.sticker-filter[data-filter="cheer"]');
  if (cheerFilter) {
    cheerFilter.addEventListener('click', () => {
      window.setTimeout(() => collect('cheer', null), 350);
    });
  }
  if (huntReset) {
    huntReset.addEventListener('click', () => {
      huntState.clear();
      storage.set(HUNT_KEY, []);
      document.querySelectorAll('[data-fragment]').forEach((el) => {
        if (el.classList.contains('fragment-door') && !doc.classList.contains('is-door-open')) { el.hidden = true; return; }
        el.hidden = false;
        el.classList.remove('is-found');
      });
      const inline = document.querySelector('.fragment-inline');
      if (inline) inline.setAttribute('aria-label', '拾起一颗月亮碎片');
      const fd = document.querySelector('.fragment-door');
      if (fd) fd.setAttribute('aria-label', '拾起一颗月亮碎片');
      paintHunt();
      showToast('月亮碎片都回到了原处，再找一遍吧');
    });
  }
  if (fullmoon) {
    if (fullmoonClose) fullmoonClose.addEventListener('click', closeFullMoon);
    fullmoon.addEventListener('click', (event) => { if (event.target === fullmoon) closeFullMoon(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !fullmoon.hidden) closeFullMoon(); });
  }

  /* ---------- 60s: a falling star you can catch ---------- */
  if (!huntState.has('star')) {
    window.setTimeout(() => {
      if (huntState.has('star')) return;
      const star = document.createElement('button');
      star.type = 'button';
      star.className = 'hunt-shooting-star';
      star.setAttribute('aria-label', '接住这颗流星');
      star.innerHTML = '<span aria-hidden="true">✦</span>';
      star.addEventListener('click', (event) => { event.stopPropagation(); collect('star', null); star.remove(); });
      document.body.appendChild(star);
      window.setTimeout(() => star.remove(), 14000);
    }, /hunt-test/.test(location.search) ? 2000 : 60000);
  }

  /* ---------- flip cards ---------- */
  document.querySelectorAll('[data-flip]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('.fragment')) return;
      card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', String(card.classList.contains('is-flipped')));
    });
    card.setAttribute('aria-pressed', 'false');
  });

  /* ---------- counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const run = (el) => {
      const target = Number(el.dataset.count) || 0;
      if (reduceMotion) { el.textContent = String(target); return; }
      const start = performance.now(), dur = 1400;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((e) => { if (e.isIntersecting) { run(e.target); obs.unobserve(e.target); } });
      }, { threshold: 0.4 });
      counters.forEach((c) => io.observe(c));
    } else counters.forEach(run);
  }

  /* ---------- FAQ: stagger words ---------- */
  document.querySelectorAll('.faq-a p').forEach((p) => {
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part, i, arr) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span');
            s.className = 'w'; s.style.setProperty('--wi', String(i)); s.textContent = part;
            frag.appendChild(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && !child.classList.contains('fragment')) walk(child);
      });
    };
    walk(p);
  });

  /* ---------- parallax stars + stardust ---------- */
  const parallaxStars = document.getElementById('stars');
  if (parallaxStars && !reduceMotion) {
    const depth = Number(parallaxStars.dataset.parallax) || 0.15;
    window.addEventListener('scroll', () => {
      parallaxStars.style.transform = `translateY(${window.scrollY * depth}px)`;
    }, { passive: true });
  }
  const dust = document.getElementById('stardust');
  if (dust && finePointer && !reduceMotion) {
    const ctx = dust.getContext('2d');
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => { w = dust.width = innerWidth * dpr; h = dust.height = innerHeight * dpr; dust.style.width = innerWidth + 'px'; dust.style.height = innerHeight + 'px'; };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    const parts = [];
    let last = 0;
    window.addEventListener('pointermove', (event) => {
      const now = performance.now();
      if (now - last < 18) return;
      last = now;
      parts.push({ x: event.clientX * dpr, y: event.clientY * dpr, vx: (Math.random() - .5) * .6, vy: -Math.random() * .5, life: 1, r: (Math.random() * 1.6 + .6) * dpr });
      if (parts.length > 90) parts.splice(0, parts.length - 90);
    }, { passive: true });
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.025;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = p.life * .9;
        ctx.fillStyle = Math.random() < .25 ? '#f1deac' : '#dfe5ff';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- easter egg: type "yueliang" ---------- */
  const MAGIC = 'yueliang';
  let typed = '';
  document.addEventListener('keydown', (event) => {
    if (event.target && /^(INPUT|TEXTAREA)$/.test(event.target.tagName)) return;
    if (!/^[a-z]$/i.test(event.key)) { typed = ''; return; }
    typed = (typed + event.key.toLowerCase()).slice(-MAGIC.length);
    if (typed === MAGIC) { typed = ''; starRain(); }
  });
  function starRain() {
    if (reduceMotion) return;
    const box = document.createElement('div');
    box.className = 'star-rain';
    for (let i = 0; i < 70; i++) {
      const s = document.createElement('i');
      s.textContent = Math.random() < .5 ? '✦' : '✧';
      s.style.left = Math.random() * 100 + '%';
      s.style.setProperty('--sz', (Math.random() * 1.1 + .5) + 'rem');
      s.style.setProperty('--dur', (Math.random() * 1.8 + 1.6) + 's');
      s.style.setProperty('--delay', (Math.random() * 1.2) + 's');
      box.appendChild(s);
    }
    document.body.appendChild(box);
    window.setTimeout(() => box.remove(), 5200);
  }

  /* ---------- floating sticker micro-interaction ---------- */
  document.querySelectorAll('.float-sticker').forEach((el) => {
    el.addEventListener('click', () => {
      el.animate([{ transform: 'rotate(-9deg) scale(1)' }, { transform: 'rotate(8deg) scale(1.15)' }, { transform: 'rotate(-9deg) scale(1)' }], { duration: 700, easing: 'cubic-bezier(.2,.8,.24,1)' });
    });
  });
})();
