// Click a picture in a page to see it large; click anywhere or press Esc to close.
// Pictures inside links keep working as links.
export function setupZoom() {
  let overlay: HTMLDivElement | null = null;
  const close = () => {
    if (!overlay) return;
    const o = overlay; overlay = null;
    o.classList.remove('open');
    setTimeout(() => o.remove(), 200);
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e: KeyboardEvent) => {if (e.key === 'Escape') close();};
  document.addEventListener('click', event => {
    const img = (event.target as HTMLElement)?.closest?.('.vp-doc img') as HTMLImageElement | null;
    if (!img || img.closest('a') || img.closest('.home-top')) return;
    event.preventDefault();
    overlay = document.createElement('div');
    overlay.className = 'ps-zoom';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', img.alt || '');
    const big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    overlay.append(big);
    if (img.alt) {const cap = document.createElement('p'); cap.textContent = img.alt; overlay.append(cap);}
    overlay.addEventListener('click', close);
    document.body.append(overlay);
    requestAnimationFrame(() => overlay?.classList.add('open'));
    document.addEventListener('keydown', onKey);
  });
}
