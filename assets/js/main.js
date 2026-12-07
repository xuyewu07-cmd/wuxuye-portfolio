/* ==========================================================================
   LIN YU — PORTFOLIO 2026
   Vanilla interactions. No dependencies, no network.
   Effects are hand-built takes on Split Text, Variable Proximity, Blur Text,
   Count Up, Click Spark, Magnet, Crosshair Cursor, Scroll Velocity, Scroll
   Expand, Spotlight/Tilted Card, Noise and Infinite Marquee.
   ========================================================================== */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const $ = (sel, ctx = doc) => ctx.querySelector(sel);
  const $$ = (sel, ctx = doc) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------------------------------------------------- */
  /* Split Text                                                              */
  /* ----------------------------------------------------------------------- */
  function splitChars(el) {
    if (!el) return [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent;
          if (!text) return;
          const frag = doc.createDocumentFragment();
          Array.from(text).forEach((ch) => {
            if (/\s/.test(ch)) {
              frag.appendChild(doc.createTextNode(' '));
              return;
            }
            const outer = doc.createElement('span');
            outer.className = 'char';
            const inner = doc.createElement('span');
            inner.className = 'char__inner';
            inner.textContent = ch;
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    const chars = $$('.char', el);
    chars.forEach((c, i) => c.style.setProperty('--i', i));
    return chars;
  }

  $$('[data-split]').forEach(splitChars);

  function splitBlur(el) {
    if (!el) return [];
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const text = child.textContent;
          if (!text) return;
          const frag = doc.createDocumentFragment();
          Array.from(text).forEach((ch) => {
            if (/\s/.test(ch)) {
              frag.appendChild(doc.createTextNode(' '));
              return;
            }
            const span = doc.createElement('span');
            span.className = 'blur-char';
            span.textContent = ch;
            frag.appendChild(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          walk(child);
        }
      });
    };
    walk(el);
    const chars = $$('.blur-char', el);
    chars.forEach((c, i) => c.style.setProperty('--i', Math.min(i, 30)));
    return chars;
  }
  $$('[data-blur]').forEach(splitBlur);

  /* ----------------------------------------------------------------------- */
  /* Preloader                                                               */
  /* ----------------------------------------------------------------------- */
  const loader = $('#loader');
  const loaderCount = $('#loaderCount');
  const loaderBar = $('#loaderBar');
  let loaderDone = false;

  function finishLoading() {
    if (loaderDone) return;
    loaderDone = true;
    if (loaderCount) loaderCount.textContent = '100';
    if (loaderBar) loaderBar.style.transform = 'scaleX(1)';
    if (loader) loader.style.setProperty('--load', '1');
    bodyReady();
    window.setTimeout(() => {
      if (!loader) return;
      loader.classList.add('is-done');
      window.setTimeout(() => loader.remove(), 1200);
    }, 260);
  }

  function bodyReady() {
    doc.body.classList.add('is-ready');
  }

  if (reduceMotion) {
    if (loader) loader.remove();
    bodyReady();
    loaderDone = true;
  } else {
    const start = performance.now();
    const duration = 1650;
    const countUp = (now) => {
      const t = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      if (loaderCount) loaderCount.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      if (loaderBar) loaderBar.style.transform = `scaleX(${eased})`;
      if (loader) loader.style.setProperty('--load', eased.toFixed(3));
      if (t < 1) requestAnimationFrame(countUp);
      else window.setTimeout(finishLoading, 180);
    };
    requestAnimationFrame(countUp);
    // safety net: never let the loader trap the page
    window.setTimeout(finishLoading, 3200);
  }

  /* ----------------------------------------------------------------------- */
  /* Reveal on scroll                                                        */
  /* ----------------------------------------------------------------------- */
  const revealTargets = $$('.reveal, [data-blur], .numbers__item');
  if ('IntersectionObserver' in window) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        revealIO.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach((el) => revealIO.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-inview'));
  }

  /* ----------------------------------------------------------------------- */
  /* Hero: variable proximity                                                */
  /* ----------------------------------------------------------------------- */
  const heroTitle = $('[data-proximity]');
  if (heroTitle && finePointer && !reduceMotion) {
    const chars = $$('.char', heroTitle);
    let rects = [];
    let pointer = { x: -9999, y: -9999 };
    let needUpdate = false;

    const measure = () => {
      rects = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: Math.max(r.width, r.height) };
      });
    };

    const paint = () => {
      needUpdate = false;
      chars.forEach((c, i) => {
        const r = rects[i];
        if (!r) return;
        const dist = Math.hypot(pointer.x - r.x, pointer.y - r.y);
        const radius = Math.max(190, r.s * 2.4);
        const raw = clamp(1 - dist / radius, 0, 1);
        c.style.setProperty('--prox', (raw * raw).toFixed(3));
      });
    };

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!needUpdate) {
        needUpdate = true;
        requestAnimationFrame(paint);
      }
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      chars.forEach((c) => c.style.setProperty('--prox', '0'));
    };

    heroTitle.addEventListener('pointermove', onMove, { passive: true });
    heroTitle.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('load', measure);
    measure();
  }

  /* ----------------------------------------------------------------------- */
  /* Custom cursor                                                           */
  /* ----------------------------------------------------------------------- */
  const cursor = $('#cursor');
  const cursorDot = cursor ? $('.cursor__dot', cursor) : null;
  const cursorRing = cursor ? $('.cursor__ring', cursor) : null;
  const cursorLabel = $('#cursorLabel');
  const cursorState = { x: 0, y: 0, rx: 0, ry: 0, active: false, visible: false };

  if (cursor && finePointer && !reduceMotion) {
    const setActive = (label) => {
      if (!cursor) return;
      const has = Boolean(label);
      cursorState.active = has;
      cursor.classList.toggle('is-active', has);
      if (cursorLabel) cursorLabel.textContent = has ? label : '';
    };

    doc.addEventListener('pointermove', (e) => {
      cursorState.x = e.clientX;
      cursorState.y = e.clientY;
      if (!cursorState.visible) {
        cursorState.visible = true;
        cursorState.rx = e.clientX;
        cursorState.ry = e.clientY;
        cursor.classList.remove('is-hidden');
      }
      if (cursorDot) cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    }, { passive: true });

    doc.addEventListener('pointerover', (e) => {
      const target = e.target.closest('[data-cursor], a, button');
      if (!target) {
        setActive(false);
        return;
      }
      const label = target.getAttribute('data-cursor-label') || target.getAttribute('data-cursor');
      setActive(label || '');
    });

    doc.addEventListener('pointerout', (e) => {
      if (!e.relatedTarget) return;
      const next = e.relatedTarget.closest && e.relatedTarget.closest('[data-cursor], a, button');
      if (!next) setActive(false);
    });

    doc.addEventListener('pointerleave', () => {
      cursor.classList.add('is-hidden');
      cursorState.visible = false;
    });

    doc.addEventListener('pointerenter', () => {
      cursor.classList.remove('is-hidden');
      cursorState.visible = true;
    });
  }

  /* ----------------------------------------------------------------------- */
  /* Click spark                                                             */
  /* ----------------------------------------------------------------------- */
  function initSparks() {
    const canvas = $('#sparks');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    let dpr = 1;
    let particles = [];
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const colors = ['#ece8df', '#ff5a2b', '#ff8a5c', '#ece8df'];

    const spawn = (x, y) => {
      for (let i = 0; i < 16; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 4.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.018 + Math.random() * 0.025,
          len: 2 + Math.random() * 9,
          color: colors[Math.floor(Math.random() * colors.length)],
          width: Math.random() < 0.3 ? 2 : 1
        });
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0);
      particles.forEach((p) => {
        const prevX = p.x;
        const prevY = p.y;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.life -= p.decay;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.width;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(prevX - p.vx * p.len, prevY - p.vy * p.len);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      if (particles.length) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    doc.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      spawn(e.clientX, e.clientY);
    });
  }
  initSparks();

  /* ----------------------------------------------------------------------- */
  /* Magnetic elements                                                       */
  /* ----------------------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$('[data-magnet]').forEach((el) => {
      const centered = el.classList.contains('reel__play');
      const base = centered ? 'translate(-50%, -50%) ' : '';
      let raf = 0;
      let target = { x: 0, y: 0 };
      let current = { x: 0, y: 0 };

      const animate = () => {
        current.x = lerp(current.x, target.x, 0.18);
        current.y = lerp(current.y, target.y, 0.18);
        el.style.transform = `${base}translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
        if (Math.abs(current.x - target.x) > 0.1 || Math.abs(current.y - target.y) > 0.1) {
          raf = requestAnimationFrame(animate);
        } else {
          raf = 0;
        }
      };

      const start = () => { if (!raf) raf = requestAnimationFrame(animate); };

      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const strength = parseFloat(el.style.getPropertyValue('--magnet')) || 10;
        target.x = clamp((e.clientX - (r.left + r.width / 2)) * 0.22, -strength, strength);
        target.y = clamp((e.clientY - (r.top + r.height / 2)) * 0.22, -strength, strength);
        start();
      });

      el.addEventListener('pointerleave', () => {
        target.x = 0;
        target.y = 0;
        start();
      });
    });
  }

  /* ----------------------------------------------------------------------- */
  /* Scramble text                                                           */
  /* ----------------------------------------------------------------------- */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/—+*';
  $$('[data-scramble]').forEach((el) => {
    const original = el.dataset.scramble || el.textContent;
    let timer = null;
    const run = () => {
      if (reduceMotion || timer) return;
      const start = performance.now();
      const dur = 520;
      timer = window.setInterval(() => {
        const t = (performance.now() - start) / dur;
        if (t >= 1) {
          el.textContent = original;
          window.clearInterval(timer);
          timer = null;
          return;
        }
        el.textContent = Array.from(original).map((ch, i) => {
          if (ch === ' ') return ' ';
          return i / original.length < t ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }).join('');
      }, 38);
    };
    el.addEventListener('pointerenter', run);
    const link = el.closest('.nav__link');
    if (link) link.addEventListener('pointerenter', run, { once: false });
  });

  /* ----------------------------------------------------------------------- */
  /* Marquees (scroll velocity)                                              */
  /* ----------------------------------------------------------------------- */
  const marquees = $$('[data-marquee]').map((el) => {
    const track = $('.marquee__track', el);
    const group = $('.marquee__group', el);
    return {
      el,
      track,
      group,
      speed: parseFloat(el.dataset.speed) || 0.5,
      x: 0,
      half: 0,
      measure() {
        if (!track || !group) return;
        this.half = group.getBoundingClientRect().width;
      },
      update(scrollVel) {
        if (!track || !group || this.half <= 0 || reduceMotion) return;
        const boost = clamp(scrollVel * 0.35, -9, 9);
        this.x += this.speed + boost;
        this.x = ((this.x % this.half) + this.half) % this.half;
        const skew = clamp(scrollVel * 0.035, -3.5, 3.5);
        track.style.transform = `translate3d(${(-this.x).toFixed(2)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      }
    };
  });
  const measureMarquees = () => marquees.forEach((m) => m.measure());
  window.addEventListener('load', measureMarquees);
  window.addEventListener('resize', measureMarquees, { passive: true });
  measureMarquees();

  /* ----------------------------------------------------------------------- */
  /* Showreel player                                                         */
  /* ----------------------------------------------------------------------- */
  const reelStage = $('#reelStage');
  if (reelStage) {
    const playBtn = $('#reelPlay');
    const frames = $$('.reel__frame', reelStage);
    const timeEl = $('#reelTime');
    const progressEl = $('#reelProgress');
    const durationEl = $('#reelDuration');
    const video = $('video', reelStage);
    const fallbackTotal = 8;
    let playing = false;
    let startAt = 0;
    let elapsed = 0;
    let activeFrame = 0;
    let raf = 0;

    const duration = () => {
      if (video && Number.isFinite(video.duration) && video.duration > 0) return video.duration;
      return fallbackTotal;
    };

    const tc = (seconds) => {
      const s = Math.max(0, seconds);
      const hh = String(Math.floor(s / 3600)).padStart(2, '0');
      const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const ss = String(Math.floor(s % 60)).padStart(2, '0');
      const ff = String(Math.floor((s % 1) * 30)).padStart(2, '0');
      return `${hh}:${mm}:${ss}:${ff}`;
    };
    const mmss = (seconds) => {
      const s = Math.max(0, seconds);
      return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    };

    const setFrame = (idx) => {
      if (!frames.length || idx === activeFrame) return;
      frames[activeFrame].classList.remove('is-active');
      frames[idx].classList.add('is-active');
      activeFrame = idx;
    };

    const setUI = (s) => {
      const total = duration();
      if (progressEl) progressEl.style.transform = `scaleX(${clamp(s / total, 0, 1)})`;
      if (timeEl) timeEl.textContent = tc(s);
      if (durationEl) durationEl.textContent = `${mmss(s)} / ${mmss(total)}`;
    };

    const loop = (now) => {
      if (!playing) return;
      elapsed = ((now - startAt) / 1000) % fallbackTotal;
      setUI(elapsed);
      if (frames.length) setFrame(elapsed < 8 ? 0 : elapsed < 16 ? 1 : 2);
      raf = requestAnimationFrame(loop);
    };

    const setPlayingUI = (state) => {
      reelStage.classList.toggle('is-playing', state);
      if (playBtn) {
        playBtn.classList.toggle('is-playing', state);
        playBtn.setAttribute('aria-label', state ? '暂停精选片段' : '播放精选片段');
        const label = $('.reel__play-label', playBtn);
        if (label) label.textContent = state ? 'PAUSE CUT' : 'PLAY CUT';
      }
    };

    const play = () => {
      if (playing) return;
      playing = true;
      setPlayingUI(true);
      if (video) {
        video.play().catch(() => {
          playing = false;
          setPlayingUI(false);
        });
        return;
      }
      startAt = performance.now() - elapsed * 1000;
      raf = requestAnimationFrame(loop);
    };

    const pause = () => {
      if (!playing) return;
      playing = false;
      setPlayingUI(false);
      if (video) video.pause();
      cancelAnimationFrame(raf);
    };

    const toggle = () => (playing ? pause() : play());

    if (playBtn) {
      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle();
      });
    }
    reelStage.addEventListener('click', (e) => {
      if (e.target.closest('#reelPlay') || e.target.closest('a')) return;
      toggle();
    });
    if (video) {
      video.addEventListener('loadedmetadata', () => setUI(video.currentTime || 0));
      video.addEventListener('timeupdate', () => setUI(video.currentTime || 0));
      video.addEventListener('play', () => {
        playing = true;
        setPlayingUI(true);
      });
      video.addEventListener('pause', () => {
        if (video.ended) return;
        playing = false;
        setPlayingUI(false);
      });
      video.addEventListener('ended', () => {
        playing = false;
        setPlayingUI(false);
        setUI(video.duration || 0);
      });
    }
    setUI(0);
  }

  /* ----------------------------------------------------------------------- */
  /* Count up                                                                */
  /* ----------------------------------------------------------------------- */
  const counters = $$('[data-count]');
  if (counters.length) {
    const runCounter = (el) => {
      const target = parseFloat(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || '';
      const pad = parseInt(el.dataset.pad || '0', 10);
      const format = (value) => {
        let str = String(Math.round(value));
        if (pad) str = str.padStart(pad, '0');
        return str + suffix;
      };
      if (reduceMotion) {
        el.textContent = format(target);
        return;
      }
      const start = performance.now();
      const dur = 1700;
      const step = (now) => {
        const t = clamp((now - start) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        el.textContent = format(target * eased);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = format(target);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const co = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          co.unobserve(entry.target);
        });
      }, { threshold: 0.5 });
      counters.forEach((c) => co.observe(c));
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ----------------------------------------------------------------------- */
  /* Accordion                                                               */
  /* ----------------------------------------------------------------------- */
  const acc = $('#accordion');
  if (acc) {
    const items = $$('.acc__item', acc);
    const setOpen = (item, open) => {
      const head = $('.acc__head', item);
      const panel = $('.acc__panel', item);
      if (!head || !panel) return;
      item.classList.toggle('is-open', open);
      head.setAttribute('aria-expanded', String(open));
      panel.style.maxHeight = open ? `${panel.scrollHeight}px` : '0px';
    };
    items.forEach((item) => {
      const head = $('.acc__head', item);
      if (!head) return;
      head.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          if (other !== item) setOpen(other, false);
        });
        setOpen(item, willOpen);
      });
    });
    const first = items.find((item) => item.classList.contains('is-open'));
    if (first) setOpen(first, true);
    window.addEventListener('resize', () => {
      const open = items.find((item) => item.classList.contains('is-open'));
      if (open) {
        const panel = $('.acc__panel', open);
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    }, { passive: true });
  }

  /* ----------------------------------------------------------------------- */
  /* Tilt cards                                                              */
  /* ----------------------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$('[data-tilt]').forEach((el) => {
      const inner = $('.about__portrait-inner', el) || el;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.015)`;
        el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      });
      el.addEventListener('pointerleave', () => {
        inner.style.transform = '';
      });
    });
  }

  /* ----------------------------------------------------------------------- */
  /* Clocks                                                                  */
  /* ----------------------------------------------------------------------- */
  const clock = $('#clock');
  const clockBig = $('#clockBig');
  const timeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  const updateClock = () => {
    const value = timeFmt.format(new Date());
    if (clock) clock.textContent = value;
    if (clockBig) clockBig.textContent = value;
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  /* ----------------------------------------------------------------------- */
  /* Nav current section                                                     */
  /* ----------------------------------------------------------------------- */
  const navLinks = $$('.nav__link');
  const sections = navLinks
    .map((link) => ({ link, target: $(link.getAttribute('href')) }))
    .filter((item) => item.target);
  if ('IntersectionObserver' in window && sections.length) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sections.forEach(({ link, target }) => {
          link.classList.toggle('is-current', target === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(({ target }) => navIO.observe(target));
  }

  /* ----------------------------------------------------------------------- */
  /* Master rAF loop: scroll UI, marquee, cursor, reel expand                */
  /* ----------------------------------------------------------------------- */
  const siteHead = $('#siteHead');
  const scrollBar = $('#scrollBar');
  const reelSection = $('#reel');
  let lastY = window.scrollY;
  let scrollVel = 0;

  const updateScrollUI = () => {
    const y = window.scrollY;
    if (siteHead) siteHead.classList.toggle('is-scrolled', y > 40);
    if (scrollBar) {
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      scrollBar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    }
    if (reelSection && reelStage) {
      const r = reelSection.getBoundingClientRect();
      const p = clamp((window.innerHeight - r.top) / (window.innerHeight * 0.92), 0, 1);
      reelStage.style.setProperty('--p', p.toFixed(3));
    }
  };

  const tick = () => {
    const y = window.scrollY;
    scrollVel = scrollVel * 0.86 + (y - lastY) * 0.14;
    lastY = y;

    updateScrollUI();
    marquees.forEach((m) => m.update(scrollVel));

    if (cursor && cursorState.visible) {
      cursorState.rx = lerp(cursorState.rx, cursorState.x, 0.16);
      cursorState.ry = lerp(cursorState.ry, cursorState.y, 0.16);
      if (cursorRing) cursorRing.style.transform = `translate3d(${cursorState.rx.toFixed(1)}px, ${cursorState.ry.toFixed(1)}px, 0)`;
    }

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* ----------------------------------------------------------------------- */
  /* Misc                                                                    */
  /* ----------------------------------------------------------------------- */
  // Keep the hero headline perfectly laid out after webfonts settle.
  if (doc.fonts && doc.fonts.ready) {
    doc.fonts.ready.then(() => {
      window.dispatchEvent(new Event('resize'));
    }).catch(() => {});
  }

  // Prevent placeholder social links from jumping the page.
  $$('.contact__block a[href="#"]').forEach((a) => {
    a.addEventListener('click', (e) => e.preventDefault());
  });

  // Make the hero reel link open the showreel section smoothly.
  const heroReel = $('.hero__reel');
  if (heroReel) {
    heroReel.addEventListener('click', (e) => {
      e.preventDefault();
      const target = $('#reel');
      if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }
})();
