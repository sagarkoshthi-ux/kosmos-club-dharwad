/* Kosmos Club · site behaviour. No framework; Lenis is optional (loaded from CDN). */
(() => {
  'use strict';
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Where enquiry forms are sent. Set to the club's form service (Formspree, Google Apps Script, etc.). */
  const FORM_ENDPOINT = '';

  doc.classList.add('js');

  /* ---------- Language ---------- */
  function setLang(l) {
    doc.dataset.lang = l;
    doc.lang = l === 'kn' ? 'kn' : 'en';
    try { localStorage.setItem('kosmos-lang', l); } catch (e) {}
    $$('[data-ph-en]').forEach((el) => { el.placeholder = l === 'kn' ? el.dataset.phKn : el.dataset.phEn; });
    $$('[data-aria-en]').forEach((el) => { el.setAttribute('aria-label', l === 'kn' ? el.dataset.ariaKn : el.dataset.ariaEn); });
    $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
  }
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)));
  setLang(doc.dataset.lang || 'en');

  /* ---------- Smooth scroll (optional) ---------- */
  let lenis = null;
  if (!reduce && window.Lenis && fine) {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  /* ---------- Header ---------- */
  const header = $('.header');
  let lastY = 0;
  const onScrollHeader = () => {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 60);
    const menuOpen = $('.menu')?.classList.contains('is-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 4);
    if (y < lastY - 4 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
  };

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger'), menu = $('.menu');
  if (burger && menu) {
    const toggle = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      document.body.style.overflow = open ? 'hidden' : '';
      header.dataset.menu = open ? 'open' : '';
    };
    menu.inert = true;
    burger.addEventListener('click', () => toggle(burger.getAttribute('aria-expanded') !== 'true'));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { toggle(false); burger.focus(); } });
  }

  /* ---------- Split headings into words ---------- */
  $$('[data-split]').forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--i', i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          if (n.hasAttribute('lang') || n.hasAttribute('data-en')) i = 0;
          walk(n);
        }
      });
    };
    walk(el);
  });

  /* ---------- Reveal on view ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  const startReveals = () => $$('[data-reveal],[data-split],[data-clip]').forEach((el) => io.observe(el));

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      const el = e.target, end = +el.dataset.count, start = +(el.dataset.from || 0), dur = 1800;
      if (reduce) { el.textContent = end; return; }
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(start + (end - start) * k);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  /* ---------- Scroll-linked: parallax, hero, timeline ---------- */
  const parallax = $$('[data-parallax]');
  const heroMedia = $('.hero__media');
  const heroGiant = $('.hero__giant');
  const htl = $('.htl');
  const htlTrack = htl && $('.htl__track', htl);
  const htlBar = htl && $('.tl-progress i', htl);
  const sizeTimeline = () => {
    if (!htl) return;
    if (innerWidth < 900 || reduce) { htl.style.height = ''; htlTrack.style.transform = ''; htl.classList.add('is-static'); return; }
    htl.classList.remove('is-static');
    const dist = htlTrack.scrollWidth - innerWidth + 40;
    htl.style.height = `${dist + innerHeight}px`;
    htl.dataset.dist = dist;
  };
  const onScroll = () => {
    onScrollHeader();
    if (reduce) return;
    const vh = innerHeight;
    parallax.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${(p * (+el.dataset.parallax || 10)).toFixed(2)}%, 0) scale(1.12)`;
    });
    if (heroMedia) {
      const y = Math.min(scrollY / vh, 1);
      heroMedia.style.transform = `scale(${1 + y * 0.12})`;
      if (heroGiant) heroGiant.style.transform = `translate3d(0, ${y * -18}%, 0)`;
    }
    if (htl && !htl.classList.contains('is-static')) {
      const r = htl.getBoundingClientRect();
      const dist = +htl.dataset.dist || 0;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      htlTrack.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
      if (htlBar) htlBar.style.transform = `scaleX(${p})`;
    }
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { sizeTimeline(); onScroll(); });
  sizeTimeline();

  /* ---------- Orbiting ball ---------- */
  $$('.orbit').forEach((o) => {
    const b = document.createElement('i'); o.appendChild(b);
    let a = 0;
    const spin = () => { const w = o.clientWidth / 2, h = o.clientHeight / 2; b.style.transform = `translate(${w + Math.cos(a) * w}px, ${h + Math.sin(a) * h}px)`; b.style.opacity = Math.sin(a) < -0.2 ? .35 : 1; a += 0.006; if (!reduce) requestAnimationFrame(spin); };
    spin();
  });

  /* ---------- Hero video control ---------- */
  $$('[data-video-toggle]').forEach((btn) => {
    const v = $(btn.dataset.videoToggle);
    if (!v) return;
    const label = () => { btn.setAttribute('aria-pressed', String(v.paused)); btn.querySelector('.vt-pause').hidden = v.paused; btn.querySelector('.vt-play').hidden = !v.paused; };
    btn.addEventListener('click', () => { v.paused ? v.play() : v.pause(); label(); });
    v.addEventListener('play', label); v.addEventListener('pause', label);
    if (reduce) { v.pause(); v.removeAttribute('autoplay'); }
    label();
  });
  if (reduce) $$('video[autoplay]').forEach((v) => v.pause());

  /* ---------- Magnetic buttons ---------- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- Cursor ball ---------- */
  if (fine && !reduce) {
    const c = document.createElement('div'); c.className = 'cursor'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; c.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
    const loop = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('a, button, summary, label, [data-cursor]');
      c.classList.toggle('is-big', !!t && !t.closest('.game'));
      c.classList.toggle('is-hidden', !!e.target.closest('.game, input, textarea, select'));
    });
  }

  /* ---------- Rails ---------- */
  $$('[data-rail]').forEach((wrap) => {
    const rail = $('.rail', wrap);
    $$('[data-dir]', wrap).forEach((b) => b.addEventListener('click', () => {
      const card = rail.firstElementChild; const step = card ? card.getBoundingClientRect().width + 14 : 300;
      rail.scrollBy({ left: step * +b.dataset.dir, behavior: reduce ? 'auto' : 'smooth' });
    }));
  });

  /* ---------- Event rows: image follows pointer ---------- */
  if (fine) {
    const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = '<img alt="">';
    document.body.appendChild(peek);
    const img = $('img', peek);
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    const follow = () => { px += (tx - px) * 0.18; py += (ty - py) * 0.18; peek.style.left = px + 'px'; peek.style.top = py + 'px'; raf = requestAnimationFrame(follow); };
    $$('.erow[data-img]').forEach((row) => {
      row.addEventListener('pointerenter', (e) => { img.src = row.dataset.img; tx = px = e.clientX + 170; ty = py = e.clientY; peek.classList.add('is-on'); cancelAnimationFrame(raf); follow(); });
      row.addEventListener('pointermove', (e) => { tx = e.clientX + 170; ty = e.clientY; });
      row.addEventListener('pointerleave', () => { peek.classList.remove('is-on'); setTimeout(() => cancelAnimationFrame(raf), 400); });
    });
  }

  /* ---------- Facility list: active image ---------- */
  const fl = $('.flist');
  if (fl) {
    const imgs = $$('.flist__media img', fl), items = $$('.fitem', fl);
    const activate = (i) => { items.forEach((it, j) => it.classList.toggle('is-on', j === i)); imgs.forEach((im, j) => im.classList.toggle('is-on', j === i)); };
    const fio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) activate(items.indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((it, i) => { fio.observe(it); it.addEventListener('pointerenter', () => activate(i)); });
    activate(0);
  }

  /* ---------- Gallery: filters + lightbox ---------- */
  const gal = $('.masonry');
  if (gal) {
    const items = $$('.g-item', gal);
    $$('.filters button').forEach((b) => b.addEventListener('click', () => {
      $$('.filters button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      items.forEach((it) => it.classList.toggle('is-out', f !== 'all' && it.dataset.album !== f));
    }));
    const lb = $('.lightbox'), lbImg = $('.lightbox__stage img', lb), lbCap = $('.lightbox__cap', lb), lbCount = $('.lightbox__count', lb);
    let cur = 0, opener = null;
    const visible = () => items.filter((it) => !it.classList.contains('is-out'));
    const show = (i) => {
      const v = visible(); cur = (i + v.length) % v.length; const it = v[cur]; const im = $('img', it);
      lbImg.src = it.getAttribute('href'); lbImg.alt = im.alt;
      lbCap.innerHTML = $('.g-cap', it).innerHTML; lbCount.textContent = `${cur + 1} / ${v.length}`;
    };
    const open = (it) => { opener = it; show(visible().indexOf(it)); lb.classList.add('is-open'); lb.inert = false; $('[data-lb="close"]', lb).focus(); document.body.style.overflow = 'hidden'; lenis?.stop(); };
    const close = () => { lb.classList.remove('is-open'); lb.inert = true; document.body.style.overflow = ''; lenis?.start(); opener?.focus(); };
    lb.inert = true;
    items.forEach((it) => it.addEventListener('click', (e) => { e.preventDefault(); open(it); }));
    $('[data-lb="close"]', lb).addEventListener('click', close);
    $('[data-lb="prev"]', lb).addEventListener('click', () => show(cur - 1));
    $('[data-lb="next"]', lb).addEventListener('click', () => show(cur + 1));
    addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
    });
    let sx = 0; lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- Enquiry forms ---------- */
  $$('form[data-enquiry]').forEach((form) => {
    const kn = () => doc.dataset.lang === 'kn';
    const msgs = {
      name: ['Please write your name.', 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.'],
      phone: ['Please give a 10-digit mobile or a landline number.', 'ದಯವಿಟ್ಟು 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಅಥವಾ ಲ್ಯಾಂಡ್‌ಲೈನ್ ಸಂಖ್ಯೆ ನೀಡಿ.'],
      area: ['Please tell us your area or city.', 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರದೇಶ ಅಥವಾ ನಗರ ತಿಳಿಸಿ.'],
      interest: ['Please choose what you are asking about.', 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿಚಾರಣೆಯ ವಿಷಯ ಆಯ್ಕೆಮಾಡಿ.'],
    };
    const check = () => {
      let ok = true, first = null;
      const set = (name, bad) => {
        const field = form.querySelector(`[data-field="${name}"]`); if (!field) return;
        field.classList.toggle('is-error', bad); $('.err', field).textContent = bad ? msgs[name][kn() ? 1 : 0] : '';
        const input = field.querySelector('input, textarea'); input?.setAttribute('aria-invalid', String(bad));
        if (bad) { ok = false; first = first || input; }
      };
      set('name', form.name.value.trim().length < 2);
      set('phone', form.phone.value.replace(/[^\d]/g, '').length < 8);
      set('area', form.area.value.trim().length < 2);
      set('interest', !form.querySelector('input[name="interest"]:checked'));
      if (first) first.focus();
      return ok;
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!check()) return;
      const btn = form.querySelector('[type="submit"]'); btn.disabled = true;
      const data = Object.fromEntries(new FormData(form));
      try {
        if (FORM_ENDPOINT) {
          const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error('send failed');
        } else {
          console.warn('Kosmos: FORM_ENDPOINT is not set; this enquiry was not sent anywhere.', data);
          /* local preview shows the success state; a live site with no endpoint asks people to call instead */
          const preview = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
          if (!preview) throw new Error('no endpoint');
        }
        form.classList.add('is-sent');
        const done = form.nextElementSibling; done?.setAttribute('tabindex', '-1'); done?.focus();
      } catch (err) {
        btn.disabled = false;
        const f = form.querySelector('.form__fail'); if (f) f.hidden = false;
      }
    });
    form.addEventListener('input', (e) => { const f = e.target.closest('.field'); if (f) f.classList.remove('is-error'); });
  });

  /* ---------- Mini rally game ---------- */
  const game = $('.game');
  if (game) {
    const cv = $('canvas', game), ctx = cv.getContext('2d');
    const overlay = $('.game__overlay', game), scoreEl = $('.game__score', game), bestEl = $('.game__best', game), endMsg = $('.game__msg', game);
    let W = 0, H = 0, dpr = 1, running = false, score = 0, best = +(localStorage.getItem('kosmos-rally') || 0);
    const ball = { x: 0, y: 0, vx: 0, vy: 0, r: 9 }, pad = { x: 0, y: 0, w: 16, h: 96 };
    let trail = [];
    bestEl.textContent = best;
    const size = () => { const r = game.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); pad.h = Math.max(70, H * 0.2); pad.x = W - 46; };
    const reset = () => { score = 0; scoreEl.textContent = 0; ball.x = W * 0.3; ball.y = H * 0.5; const sp = Math.max(5, W / 160); ball.vx = sp; ball.vy = (Math.random() * 2 - 1) * sp * 0.6; trail = []; };
    const move = (cy) => { const r = cv.getBoundingClientRect(); pad.y = Math.max(0, Math.min(H - pad.h, cy - r.top - pad.h / 2)); };
    game.addEventListener('pointermove', (e) => move(e.clientY));
    game.addEventListener('touchmove', (e) => { move(e.touches[0].clientY); e.preventDefault(); }, { passive: false });
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 4; ctx.strokeRect(14, 14, W - 28, H - 28);
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(14, H / 2); ctx.lineTo(W - 14, H / 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(W * 0.5 - 3, 14, 6, H - 28);
      trail.forEach((t, i) => { ctx.globalAlpha = (i / trail.length) * 0.35; ctx.fillStyle = '#F2622E'; ctx.beginPath(); ctx.arc(t.x, t.y, ball.r * (i / trail.length), 0, 7); ctx.fill(); });
      ctx.globalAlpha = 1; ctx.fillStyle = '#F2622E'; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 7); ctx.fill();
      ctx.fillStyle = '#1D1D1B'; const rr = 8; const { x, y, w, h } = pad;
      ctx.beginPath(); ctx.moveTo(x + rr, y); ctx.arcTo(x + w, y, x + w, y + h, rr); ctx.arcTo(x + w, y + h, x, y + h, rr); ctx.arcTo(x, y + h, x, y, rr); ctx.arcTo(x, y, x + w, y, rr); ctx.fill();
      ctx.fillStyle = '#C8102E'; ctx.fillRect(x + 3, y + 6, w - 6, h - 12);
    };
    const step = () => {
      if (!running) return;
      ball.x += ball.vx; ball.y += ball.vy;
      trail.push({ x: ball.x, y: ball.y }); if (trail.length > 14) trail.shift();
      if (ball.y < 14 + ball.r || ball.y > H - 14 - ball.r) { ball.vy *= -1; ball.y = Math.max(14 + ball.r, Math.min(H - 14 - ball.r, ball.y)); }
      if (ball.x < 14 + ball.r) { ball.vx = Math.abs(ball.vx); ball.vy += (Math.random() - 0.5) * 2; }
      if (ball.vx > 0 && ball.x + ball.r >= pad.x && ball.x < pad.x + pad.w && ball.y > pad.y - 6 && ball.y < pad.y + pad.h + 6) {
        const hit = (ball.y - (pad.y + pad.h / 2)) / (pad.h / 2);
        const sp = Math.hypot(ball.vx, ball.vy) * 1.045;
        ball.vx = -Math.abs(sp * Math.cos(hit * 0.9)); ball.vy = sp * Math.sin(hit * 0.9); ball.x = pad.x - ball.r;
        score++; scoreEl.textContent = score;
      }
      if (ball.x > W + 30) return over();
      draw(); requestAnimationFrame(step);
    };
    const over = () => {
      running = false;
      if (score > best) { best = score; try { localStorage.setItem('kosmos-rally', best); } catch (e) {} bestEl.textContent = best; }
      endMsg.hidden = false; $('[data-n]', endMsg).textContent = score; $('[data-n-kn]', endMsg).textContent = score;
      overlay.classList.remove('is-hidden'); $('button', overlay).focus();
    };
    $('button', overlay).addEventListener('click', () => { size(); reset(); overlay.classList.add('is-hidden'); running = true; requestAnimationFrame(step); });
    addEventListener('resize', () => { size(); draw(); });
    size(); reset(); draw();
  }

  /* ---------- Page curtain + preloader ---------- */
  const curtain = $('.curtain');
  const internal = (a) => a.host === location.host && !a.hash && a.target !== '_blank' && !a.hasAttribute('download') && /\.html$|\/$/.test(a.pathname);
  if (curtain && !reduce) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !internal(a) || a.pathname === location.pathname) return;
      e.preventDefault();
      curtain.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      $('svg', curtain).animate([{ opacity: 0, transform: 'scale(.8) rotate(-30deg)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 200, fill: 'forwards' });
      try { sessionStorage.setItem('kosmos-curtain', '1'); } catch (er) {}
      setTimeout(() => { location.href = a.href; }, 560);
    });
    addEventListener('pageshow', (e) => { if (e.persisted) curtain.getAnimations().forEach((an) => an.cancel()); });
  }

  const begin = () => {
    $$('[data-enter]').forEach((el, i) => { el.style.setProperty('--d', `${i * 0.08}s`); el.classList.add('is-in'); });
    startReveals(); onScroll();
    if (heroGiant && !reduce) {
      $$('span', heroGiant).forEach((s, i) => s.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1300, delay: 200 + i * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
    }
  };

  const loader = $('.loader');
  let cameByCurtain = false;
  try { cameByCurtain = sessionStorage.getItem('kosmos-curtain') === '1'; sessionStorage.removeItem('kosmos-curtain'); } catch (e) {}
  if (cameByCurtain && curtain && !reduce) {
    curtain.style.transform = 'translateY(0)';
    $('svg', curtain).style.opacity = 1;
    requestAnimationFrame(() => curtain.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished.then(() => { curtain.style.transform = ''; }));
  }
  if (loader && !doc.classList.contains('no-loader') && !reduce) {
    const yearEl = $('.loader__year', loader), bar = $('.loader__bar i', loader);
    const t0 = performance.now(), dur = 1700, from = 1924, to = new Date().getFullYear();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
      yearEl.textContent = Math.round(from + (to - from) * k); bar.style.transform = `scaleX(${k})`;
      if (p < 1) return requestAnimationFrame(tick);
      loader.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished.then(() => loader.remove());
      setTimeout(begin, 380);
    };
    requestAnimationFrame(tick);
    try { sessionStorage.setItem('kosmos-seen', '1'); } catch (e) {}
  } else {
    loader?.remove();
    begin();
  }
  /* safety: never leave content hidden */
  setTimeout(() => $$('[data-reveal],[data-split],[data-clip]').forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('is-in'); }), 4000);
})();
