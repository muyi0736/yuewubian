/* ==========================================================================
   月无边 · 月月的小站 — interactions
   ========================================================================== */
(() => {
  'use strict';

  window.__yueReady = true;
  const doc = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    randomBtn.addEventListener('click', () => {
      if (!activeStickers.length) return;
      let index = Math.floor(Math.random() * activeStickers.length);
      if (activeStickers.length > 1 && dialog && dialog.open && index === current) {
        index = (index + 1) % activeStickers.length;
      }
      openLightbox(index);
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
})();
