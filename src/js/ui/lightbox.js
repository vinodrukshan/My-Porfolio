/**
 * Screenshot Gallery Lightbox for project-details.html
 */

import { resolveMediaUrl } from '../core/media-db.js';

export function attachLightbox(items = []) {
  let modal = document.getElementById('lightbox-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <div class="lightbox-content">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <span id="lightbox-caption" style="color:var(--text-secondary);font-size:0.95rem;text-align:left;"></span>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-ghost" id="lightbox-prev">← Prev</button>
            <button type="button" class="btn btn-ghost" id="lightbox-next">Next →</button>
            <button type="button" class="btn btn-ghost" id="lightbox-close">Close ✕</button>
          </div>
        </div>
        <img id="lightbox-img" alt="" />
      </div>`;
    document.body.appendChild(modal);
  }

  let currentIndex = 0;

  async function show(index) {
    if (!items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const imgEl = document.getElementById('lightbox-img');
    const capEl = document.getElementById('lightbox-caption');
    const resolved = await resolveMediaUrl(item.url);
    imgEl.src = resolved || item.url;
    imgEl.alt = item.caption || 'Project screenshot';
    capEl.textContent = item.caption || `Screenshot ${currentIndex + 1} of ${items.length}`;
    modal.classList.add('open');
  }

  function close() {
    modal.classList.remove('open');
  }

  document.getElementById('lightbox-close')?.addEventListener('click', close);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => show(currentIndex - 1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => show(currentIndex + 1));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
  });

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      show(Number(el.getAttribute('data-lightbox-index') || 0));
    });
  });
}
