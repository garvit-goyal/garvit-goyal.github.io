(() => {
  'use strict';
  const root = document.querySelector('.travel-page');
  if (!root) return;
  // Discourage casual saving of the travel images; leave all other controls alone.
  const travelImageOnly = event => {
    if (event.target instanceof Element &&
        event.target.matches('.travel-cover img, .travel-photo, .travel-fly')) {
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
      if (!preload.has(src)) {const img = new Image(); img.src = src; preload.set(src,img);}
    }
    while (preload.size > 8) preload.delete(preload.keys().next().value);
  }
  function show(i) {
    const ticket = ++generation;
    index = i; resetZoom(); ready = false; zoom.disabled = true;
    const p = album.photos[i];
    title.textContent = album.title;
    photo.alt = album.title + ', photograph ' + (i+1);
    photo.src = url(p.preview);
    count.textContent = (i+1) + ' / ' + album.photos.length;
    prev.disabled = i === 0; next.disabled = i === album.photos.length-1;
    status.textContent = 'Loading full-size photo…';
    const full = new Image();
    full.src = url(p.full);
    full.decode().then(() => {
      if (ticket !== generation || !dialog.open) return;
      photo.src = full.src; ready = true; zoom.disabled = false; status.textContent = 'Full-size photo';
    }).catch(() => {
      if (ticket !== generation || !dialog.open) return;
      status.textContent = 'Small copy shown — full-size file not found';
    });
    previewAdjacent(i);
  }
  function imageRect(p) {
    const r = stage.getBoundingClientRect();
    const ratio = Math.min(r.width/p.width,r.height/p.height);
    const w = p.width*ratio, h = p.height*ratio;
    return {left:r.left+(r.width-w)/2,top:r.top+(r.height-h)/2,width:w,height:h};
  }
  function rectToFrame(r) {return {left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'};}
  async function fly(src, from, to, closing) {
    if (reduced.matches || !from.width || !to.width || typeof Element.prototype.animate !== 'function') return;
    const ghost = new Image(); ghost.src = src; ghost.className = 'travel-fly'; ghost.alt = '';
    Object.assign(ghost.style,rectToFrame(from));
    dialog.append(ghost);
    const a = ghost.animate([{...rectToFrame(from),borderRadius:closing?'2px':'8px'},{...rectToFrame(to),borderRadius:closing?'8px':'2px'}],{duration:310,easing:'cubic-bezier(.22,.8,.22,1)',fill:'forwards'});
    try {await a.finished;} catch (_) {} finally {ghost.remove();}
  }
  async function open(a,card) {
    if (dialog.open || moving) return;
    album = a; trigger = card; moving = true; const cover = card.querySelector('.travel-cover');
    const start = cover.getBoundingClientRect();
    oldOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    dialog.classList.add('is-moving'); dialog.showModal();
    show(0); dialog.classList.add('is-open');
    const finish = imageRect(a.photos[0]);
    await fly(url(a.photos[0].preview), start, finish, false);
    dialog.classList.remove('is-moving'); moving = false; close.focus({preventScroll:true});
  }
  async function dismiss() {
    if (!dialog.open || moving) return;
    moving = true; ++generation; resetZoom();
    const target = trigger.querySelector('.travel-cover').getBoundingClientRect();
    const current = imageRect(album.photos[index]);
    const cover = album.photos[0];
    // Return to the destination cover, even when the viewer is on another photo.
    dialog.classList.add('is-moving'); dialog.classList.remove('is-open');
    await fly(url(cover.preview), current, target, true);
    dialog.close(); dialog.classList.remove('is-moving'); photo.removeAttribute('src');
    document.body.style.overflow = oldOverflow; moving = false;
    trigger.focus({preventScroll:true}); preload.clear();
  }
  function change(delta) {
    if (!dialog.open || moving) return;
    const i = index + delta;
    if (i >= 0 && i < album.photos.length) show(i);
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
