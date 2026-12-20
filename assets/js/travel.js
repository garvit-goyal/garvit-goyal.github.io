(() => {
  'use strict';
  const root = document.querySelector('.travel-page');
  if (!root) return;
  // Discourage casual saving of the travel images; leave all other controls alone.
  const travelImageOnly = event => {
    if (event.target instanceof Element &&
        event.target.matches('.travel-cover img, .travel-photo')) {
      event.preventDefault();
    }
  };
  root.addEventListener('contextmenu', travelImageOnly);
  root.addEventListener('dragstart', travelImageOnly);

  const albums = JSON.parse(document.getElementById('travel-data').textContent);
  const base = root.dataset.base || '';
  const url = path => base.replace(/\/$/, '') + '/' + path;
  const grid = root.querySelector('.travel-grid');
  const dialog = root.querySelector('.travel-dialog');
  const stage = dialog.querySelector('.travel-stage');
  const wrap = dialog.querySelector('.travel-photo-wrap');
  const photo = dialog.querySelector('.travel-photo');
  const title = dialog.querySelector('.travel-viewer-heading');
  const count = dialog.querySelector('.travel-position');
  const status = dialog.querySelector('.travel-status');
  const prev = dialog.querySelector('.travel-prev');
  const next = dialog.querySelector('.travel-next');
  const close = dialog.querySelector('.travel-close');
  const zoom = dialog.querySelector('.travel-zoom');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let album, index = 0, trigger, generation = 0, moving = false, zoomed = false, ready = false, oldOverflow = '', touchStart;
  const preload = new Map();
  albums.forEach((a,i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'travel-card';
    // The first and last destinations frame the photo collection as panoramas.
    if (i === 0 || i === albums.length-1) card.classList.add('travel-card--feature');
    else if (i === 1 || i === 4) card.classList.add('travel-card--wide');
    else if (i === 2 || i === 3) card.classList.add('travel-card--narrow');
    const photoCount = a.photos.length + (a.photos.length === 1 ? ' photo' : ' photos');
    card.setAttribute('aria-label', 'View ' + a.title + ', ' + photoCount);
    const cover = document.createElement('div'); cover.className = 'travel-cover';
    const image = document.createElement('img'); image.src = url(a.photos[0].preview); image.draggable = false;
    image.alt = a.title; image.loading = i < 3 ? 'eager' : 'lazy'; image.decoding = 'async';
    image.width = a.photos[0].width; image.height = a.photos[0].height;
    cover.append(image);
    const caption = document.createElement('div'); caption.className = 'travel-caption';
    const text = document.createElement('div'); text.className = 'travel-caption-text';
    const name = document.createElement('span'); name.className = 'travel-title'; name.textContent = a.title;
    const meta = document.createElement('span'); meta.className = 'travel-meta';
    meta.textContent = [a.region,photoCount].filter(Boolean).join(' · ');
    const arrow = document.createElement('span'); arrow.className = 'travel-open-icon'; arrow.setAttribute('aria-hidden','true');
    arrow.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    text.append(name,meta); caption.append(text,arrow); card.append(cover,caption);
    card.addEventListener('click', () => open(a, card));
    grid.append(card);
  });
  function resetZoom() {
    zoomed = false; stage.classList.remove('is-zoomed'); wrap.classList.remove('is-zoomed'); photo.classList.remove('is-zoomed');
    photo.style.width = ''; photo.style.height = ''; wrap.style.width = ''; wrap.style.height = '';
    stage.scrollTop = 0; stage.scrollLeft = 0; zoom.setAttribute('aria-pressed','false'); zoom.setAttribute('aria-label','View at full size'); zoom.title = 'View at full size';
  }
  function toggleZoom() {
    if (!ready || moving) return;
    if (zoomed) {resetZoom();return;}
    zoomed = true;
    const p = album.photos[index];
    stage.classList.add('is-zoomed'); wrap.classList.add('is-zoomed'); photo.classList.add('is-zoomed');
    photo.style.width = p.width + 'px'; photo.style.height = p.height + 'px';
    wrap.style.width = p.width + 'px'; wrap.style.height = p.height + 'px';
    stage.scrollLeft = Math.max(0,(p.width-stage.clientWidth)/2); stage.scrollTop = Math.max(0,(p.height-stage.clientHeight)/2);
    zoom.setAttribute('aria-pressed','true'); zoom.setAttribute('aria-label','Fit to viewer'); zoom.title = 'Fit to viewer';
  }
  function previewAdjacent(i) {
    for (const j of [i-1,i+1]) {
      const p = album.photos[j]; if (!p) continue;
      const src = url(p.preview);
      if (!preload.has(src)) {
        const img = new Image(); img.src = src; preload.set(src,img);
        img.decode().catch(() => {});
      }
    }
    while (preload.size > 8) preload.delete(preload.keys().next().value);
  }

  // Decode the actual preview before revealing it. Start the full-size
  // download in parallel with the animation, but upgrade only after it ends.
  async function show(i) {
    const ticket = ++generation;
    const current = () => ticket === generation && dialog.open;
    index = i; resetZoom(); ready = false; zoom.disabled = true;
    const p = album.photos[i];
    title.textContent = album.title;
    photo.alt = album.title + ', photograph ' + (i+1);
    count.textContent = (i+1) + ' / ' + album.photos.length;
    prev.disabled = i === 0; next.disabled = i === album.photos.length-1;
    status.textContent = 'Loading preview…';

    photo.src = url(p.preview);
    let previewOK = true;
    try { await photo.decode(); }
    catch (_) { previewOK = false; }
    if (!current()) return;

    status.textContent = 'Loading full-size photo…';
    const full = new Image();
    full.src = url(p.full);
    const fullReady = full.decode().then(() => true, () => false);
    previewAdjacent(i);

    async function upgrade() {
      const ok = await fullReady;
      if (!current()) return;
      if (!ok) {
        status.textContent = previewOK
          ? 'Small copy shown — full-size file not found'
          : 'Photograph could not be loaded';
        return;
      }
      photo.src = full.src;
      try { await photo.decode(); }
      catch (_) {
        if (!current()) return;
        if (previewOK) photo.src = url(p.preview);
        status.textContent = previewOK ? 'Small copy shown — full-size file not found' : 'Photograph could not be loaded';
        return;
      }
      if (!current()) return;
      ready = true; zoom.disabled = false; status.textContent = 'Full-size photo';
    }

    // A missing preview should not prevent viewing the original.
    if (!previewOK) {
      photo.removeAttribute('src');
      await upgrade();
      return;
    }
    return upgrade;
  }
  // Fixed diagonal cover, with the timings of Codrops' Rotated Unreveal.
  // https://tympanus.net/Development/UnrevealEffects/
  const viewer = dialog.querySelector('.travel-viewer');
  const motionOK = () => !reduced.matches && typeof Element.prototype.animate === 'function';
  const cubicOut = t => 1 - (1-t)**3;
  const quintOut = t => 1 - (1-t)**5;
  const expoOut = t => t === 1 ? 1 : 1 - 2**(-10*t);

  // Sample the easing curve rather than approximating exponential easing with a bezier.
  async function tween(el, frame, duration, easing, delay = 0) {
    const frames = Array.from({length: 61}, (_, i) => ({
      ...frame(easing(i/60)), offset: i/60
    }));
    const animation = el.animate(frames, {duration, delay, fill: 'both', easing: 'linear'});
    try { await animation.finished; } catch (_) {}
    finally {
      Object.assign(el.style, frame(1));
      animation.cancel();
    }
  }

  function diagonalCover() {
    const mask = document.createElement('div');
    mask.className = 'travel-rotated-mask';
    mask.setAttribute('aria-hidden','true');
    const panel = document.createElement('div');
    panel.className = 'travel-rotated-panel';
    mask.append(panel);
    dialog.prepend(mask);
    return {mask, panel};
  }
  const coverFrame = x => ({transform: 'translate(-50%, -50%) rotate(45deg) translateX(' + x + '%)'});

  // Diagonal clipping in screen coordinates: a moving 45-degree edge,
  // without rotating or resizing the photograph.
  function diagonalFrame(el, progress, reverse = false) {
    const {width:w,height:h} = el.getBoundingClientRect();
    const d = w + h + 4;
    const k = (w+h)*progress;
    const point = (x,y) => x+'px '+y+'px';
    const points = reverse
      ? [point(d,d),point(k-d,d),point(d,k-d)]
      : [point(-d,-d),point(k+d,-d),point(-d,k+d)];
    return {clipPath:'polygon('+points.join(',')+')'};
  }

  async function open(a, card) {
    if (dialog.open || moving) return;
    album = a; trigger = card; moving = true;
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let cover, upgrade;
    try {
      dialog.showModal();
      const animated = motionOK();
      if (animated) {
        cover = diagonalCover();
        Object.assign(cover.panel.style,coverFrame(-100));
        Object.assign(viewer.style,diagonalFrame(viewer,0));
      } else {
        dialog.classList.add('is-open');
      }
      upgrade = await show(0);
      if (animated) {
        await Promise.all([
          tween(cover.panel,p=>coverFrame(-100+100*p),1100,cubicOut),
          tween(viewer,p=>diagonalFrame(viewer,p),1100,expoOut,300)
        ]);
      }
      dialog.classList.add('is-open');
    } finally {
      viewer.style.clipPath = '';
      if (cover) cover.mask.remove();
      moving = false;
      if (!dialog.open) document.body.style.overflow = oldOverflow;
    }
    if (dialog.open) close.focus({preventScroll:true});
    if (upgrade) void upgrade();
  }

  async function dismiss() {
    if (!dialog.open || moving) return;
    moving = true;
    let cover;
    try {
      ++generation;
      resetZoom();
      if (motionOK()) {
        cover = diagonalCover();
        Object.assign(cover.panel.style,coverFrame(0));
        dialog.classList.remove('is-open');
        await Promise.all([
          tween(viewer,p=>diagonalFrame(viewer,p,true),1000,quintOut),
          tween(cover.panel,p=>coverFrame(100*p),1000,cubicOut,400)
        ]);
      }
    } finally {
      dialog.classList.remove('is-open');
      dialog.close();
      viewer.style.clipPath = '';
      if (cover) cover.mask.remove();
      photo.removeAttribute('src');
      document.body.style.overflow = oldOverflow;
      preload.clear();
      moving = false;
      trigger.focus({preventScroll:true});
    }
  }

  async function change(delta) {
    if (!dialog.open || moving) return;
    const i = index + delta;
    if (i < 0 || i >= album.photos.length) return;
    moving = true;
    let previous, upgrade;
    try {
      if (motionOK()) {
        resetZoom();
        previous = wrap.cloneNode(true);
        previous.classList.add('travel-previous-photo');
        previous.setAttribute('aria-hidden','true');
        stage.prepend(previous);
        wrap.classList.add('travel-photo-reveal');
        Object.assign(wrap.style,diagonalFrame(wrap,delta>0?0:1,delta<0));
      }
      upgrade = await show(i);
      if (previous) {
        await tween(wrap,p=>diagonalFrame(wrap,delta>0?p:1-p,delta<0),1100,expoOut);
      }
    } finally {
      wrap.style.clipPath = '';
      wrap.classList.remove('travel-photo-reveal');
      if (previous) previous.remove();
      moving = false;
    }
    if (upgrade) void upgrade();
  }
  close.addEventListener('click',dismiss); prev.addEventListener('click',()=>change(-1)); next.addEventListener('click',()=>change(1)); zoom.addEventListener('click',toggleZoom);
  dialog.addEventListener('cancel', e => {e.preventDefault();dismiss();});
  dialog.addEventListener('keydown',e => {
    if (e.key === 'ArrowLeft' && !zoomed) {e.preventDefault();change(-1);}
    if (e.key === 'ArrowRight' && !zoomed) {e.preventDefault();change(1);}
  });
  stage.addEventListener('touchstart',e=>{if(e.touches.length===1&&!zoomed)touchStart=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
  stage.addEventListener('touchend',e=>{if(!touchStart||zoomed)return;const t=e.changedTouches[0],dx=t.clientX-touchStart[0],dy=t.clientY-touchStart[1];touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)change(dx<0?1:-1);},{passive:true});
})();
