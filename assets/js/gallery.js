/* 作品分类、卡片与灯箱。依赖 works-data.js。 */
(() => {
  'use strict';

  const groupsEl = document.getElementById('workGroups');
  const indexEl = document.getElementById('workIndex');
  if (!groupsEl || !Array.isArray(window.WORK_CATEGORIES)) return;

  const categories = window.WORK_CATEGORIES;
  const flat = [];
  categories.forEach((cat) => {
    cat.items.forEach((item) => flat.push({ ...item, category: cat }));
  });

  const pad = (n) => String(n).padStart(2, '0');
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  };

  /* ---------- category index ---------- */
  categories.forEach((cat, i) => {
    const link = make('a', 'work-index__link');
    link.href = `#cat-${cat.id}`;
    link.dataset.cat = cat.id;
    link.appendChild(make('span', 'work-index__num', pad(i + 1)));
    link.appendChild(make('span', 'work-index__name', cat.name));
    link.appendChild(make('span', 'work-index__count', pad(cat.items.length)));
    indexEl.appendChild(link);
  });
  const indexMeta = make('span', 'work-index__meta', `${flat.length} WORKS / ${pad(categories.length)} CATEGORIES`);
  indexEl.appendChild(indexMeta);

  /* ---------- groups + cards ---------- */
  const cards = [];

  categories.forEach((cat, ci) => {
    const group = make('article', 'work-group');
    group.id = `cat-${cat.id}`;
    group.dataset.cat = cat.id;

    const head = make('header', 'work-group__head');
    const num = make('span', 'work-group__num', `(${pad(ci + 1)})`);
    const titleWrap = make('div', 'work-group__title');
    const h3 = make('h3');
    h3.appendChild(document.createTextNode(cat.name));
    h3.appendChild(make('em', null, cat.en));
    const desc = make('p', 'work-group__desc', cat.desc);
    titleWrap.append(h3, desc);
    const count = make('span', 'work-group__count', `${pad(cat.items.length)} 件`);
    head.append(num, titleWrap, count);

    const grid = make('div', `work-grid work-grid--${cat.layout}`);

    cat.items.forEach((item, ii) => {
      const card = make('button', 'work-card');
      card.type = 'button';
      card.dataset.workId = item.id;
      card.dataset.kind = item.kind;
      card.setAttribute('aria-label', `${item.kind === 'video' ? '播放' : '查看'} ${item.title}`);
      card.dataset.cursor = item.kind === 'video' ? '播放' : '查看';
      card.style.setProperty('--ratio', item.ratio || '16 / 9');

      const media = make('span', 'work-card__media');
      const img = document.createElement('img');
      img.src = item.poster || item.src;
      img.alt = `${item.title} 封面`;
      img.width = item.width || 1600;
      img.height = item.height || 900;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);

      media.appendChild(make('span', 'work-card__veil'));
      media.appendChild(make('span', 'work-card__index', pad(ii + 1)));

      if (item.kind === 'video') {
        const play = make('span', 'work-card__play');
        play.appendChild(make('i'));
        media.appendChild(play);
        media.appendChild(make('span', 'work-card__badge', item.duration));
      }

      const foot = make('span', 'work-card__foot');
      const line = make('span', 'work-card__line');
      line.appendChild(make('span', 'work-card__title', item.title));
      line.appendChild(make('span', 'work-card__en', item.en));
      const meta = make('span', 'work-card__meta', item.meta);
      foot.append(line, meta);

      card.append(media, foot);
      card.addEventListener('click', () => openViewer(item.id, card));
      grid.appendChild(card);
      cards.push({ el: card, item });
    });

    group.append(head, grid);
    groupsEl.appendChild(group);
  });

  /* ---------- reveal cards ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-inview');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    cards.forEach(({ el }) => io.observe(el));

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.dataset.cat;
        document.querySelectorAll('.work-index__link').forEach((link) => {
          const isCurrent = link.dataset.cat === id;
          link.classList.toggle('is-current', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    document.querySelectorAll('.work-group').forEach((group) => spy.observe(group));
  } else {
    cards.forEach(({ el }) => el.classList.add('is-inview'));
  }

  /* ---------- lightbox ---------- */
  const viewer = document.getElementById('viewer');
  const stage = document.getElementById('viewerStage');
  const countEl = document.getElementById('viewerCount');
  const catEl = document.getElementById('viewerCat');
  const titleEl = document.getElementById('viewerTitle');
  const metaEl = document.getElementById('viewerMeta');
  const prevBtn = document.getElementById('viewerPrev');
  const nextBtn = document.getElementById('viewerNext');
  const extLink = document.getElementById('viewerExt');
  const panel = viewer ? viewer.querySelector('.viewer__panel') : null;
  if (!viewer || !stage) return;

  let current = -1;
  let lastTrigger = null;
  let closeTimer = 0;
  let activeVideo = null;
  let activeIframe = null;

  const currentItem = () => flat[current];

  function stopMedia() {
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('src');
      activeVideo.load();
      activeVideo = null;
    }
    if (activeIframe) {
      activeIframe.src = 'about:blank';
      activeIframe = null;
    }
  }

  function render() {
    const item = currentItem();
    if (!item) return;
    const cat = item.category;
    countEl.textContent = `${pad(current + 1)} / ${pad(flat.length)}`;
    catEl.textContent = cat.name;
    titleEl.textContent = item.title;
    metaEl.textContent = `${item.en} · ${item.meta}${item.duration ? ` · ${item.duration}` : ''}`;

    stopMedia();
    stage.replaceChildren();
    stage.classList.remove('is-image', 'is-video', 'is-bili', 'is-loading', 'is-error');
    if (extLink) extLink.hidden = true;

    const bvid = typeof item.bvid === 'string' ? item.bvid.trim() : '';

    if (item.kind === 'video' && bvid) {
      const page = Number(item.biliPage) > 1 ? Math.floor(Number(item.biliPage)) : 1;
      stage.classList.add('is-video', 'is-bili', 'is-loading');

      const iframe = document.createElement('iframe');
      iframe.src = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&page=${page}&high_quality=1&danmaku=0&autoplay=1`;
      iframe.title = `${item.title} B站视频`;
      iframe.allowFullscreen = true;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.referrerPolicy = 'no-referrer';
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('frameborder', '0');

      const loader = make('span', 'viewer__loader', 'LOADING');
      stage.appendChild(iframe);
      stage.appendChild(loader);
      iframe.addEventListener('load', () => {
        stage.classList.remove('is-loading');
        loader.remove();
      }, { once: true });
      activeIframe = iframe;

      if (extLink) {
        extLink.href = `https://www.bilibili.com/video/${encodeURIComponent(bvid)}/${page > 1 ? `?p=${page}` : ''}`;
        extLink.hidden = false;
      }
    } else if (item.kind === 'video') {
      stage.classList.add('is-video', 'is-loading');
      const video = document.createElement('video');
      video.src = item.src;
      video.poster = item.poster;
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('aria-label', `${item.title} 视频`);
      const loader = make('span', 'viewer__loader', 'LOADING');
      stage.appendChild(video);
      stage.appendChild(loader);
      // Play inside the click handler so the browser keeps the user activation.
      video.play().catch(() => {});
      video.addEventListener('canplay', () => {
        stage.classList.remove('is-loading');
        loader.remove();
        video.play().catch(() => {});
      }, { once: true });
      video.addEventListener('error', () => {
        stage.classList.remove('is-loading');
        stage.classList.add('is-error');
        stage.replaceChildren(make('p', 'viewer__error', '视频加载失败，请检查文件路径。'));
      }, { once: true });
      activeVideo = video;
    } else {
      stage.classList.add('is-image');
      const backdrop = make('span', 'viewer__backdrop');
      backdrop.style.backgroundImage = `url("${item.src}")`;
      stage.appendChild(backdrop);
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = `${item.title} ${item.en}`;
      stage.appendChild(img);
    }

    viewer.classList.remove('is-switching');
    void viewer.offsetWidth;
    viewer.classList.add('is-switching');

    // softly preload the neighbours
    [current - 1, current + 1].forEach((i) => {
      const idx = (i + flat.length) % flat.length;
      const next = flat[idx];
      if (next && next.kind === 'image') {
        const pre = new Image();
        pre.src = next.src;
      }
    });
  }

  function openViewer(id, trigger) {
    const index = flat.findIndex((item) => item.id === id);
    if (index < 0) return;
    current = index;
    lastTrigger = trigger || null;
    window.clearTimeout(closeTimer);
    render();
    viewer.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => {
      viewer.classList.add('is-open');
      if (panel) panel.focus({ preventScroll: true });
    });
  }

  function closeViewer() {
    if (viewer.hidden) return;
    viewer.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (activeVideo) activeVideo.pause();
    if (activeIframe) {
      activeIframe.src = 'about:blank';
      activeIframe = null;
    }
    closeTimer = window.setTimeout(() => {
      viewer.hidden = true;
      stage.replaceChildren();
      stopMedia();
      if (lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });
    }, 420);
  }

  function step(dir) {
    if (current < 0) return;
    current = (current + dir + flat.length) % flat.length;
    render();
  }

  document.querySelectorAll('[data-viewer-close]').forEach((el) => {
    el.addEventListener('click', closeViewer);
  });
  if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step(1));

  document.addEventListener('keydown', (e) => {
    if (viewer.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeViewer();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'Tab') {
      const focusables = Array.from(viewer.querySelectorAll('button, a[href], video[controls]'))
        .filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // expose for other modules (featured player etc.)
  window.openWorkViewer = openViewer;
})();
