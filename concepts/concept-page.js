/**
 * Khēlē (khele) — Internal Concept Page Script
 * Renders the baked SoTA Moodboard for the active concept (`data-concept="C01".."C06"`)
 * once curation JSON is populated in `moodboards-data.js`, or presents the structured
 * awaiting-curation architectural placeholder until then.
 */

(() => {
  'use strict';

  const conceptId = document.body.dataset.concept || '';
  const mount = document.getElementById('moodboard-mount');
  const statusEl = document.getElementById('moodboard-status');
  const metaEl = document.getElementById('moodboard-meta');

  if (!mount || !conceptId) return;

  const store = window.KHELE_CONCEPT_MOODBOARDS || {};
  const board = store.boards && store.boards[conceptId];
  const itemMap = store.items || {};

  const RATING_WIDTH = [178, 196, 236, 286, 350, 428];

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  const cardIds = board && board.positions ? Object.keys(board.positions) : [];
  const hasBakedCards = Boolean(board && board.status !== 'placeholder' && cardIds.length > 0);

  if (!hasBakedCards) {
    if (statusEl) statusEl.textContent = `Awaiting ${conceptId} Curation JSON`;
    if (metaEl) metaEl.textContent = `0 pinned · 0 strings · 0 doodles`;
    return;
  }

  // Render live baked moodboard composition (positions + per-concept scale/rating + doodles + strings + notes)
  const strings = Array.isArray(board.strings) ? board.strings : [];
  const doodles = board.doodles || {};
  const notes = board.notes || {};
  const scales = board.scales || {};
  const ratings = board.ratings || {};

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const cards = cardIds.map((id) => {
    const it = itemMap[id] || { id, name: id, thumb_file: '' };
    const pos = board.positions[id] || { x: 80, y: 80 };
    const rating = Number(ratings[id] ?? it.rating ?? 3);
    const scale = Number(scales[id] || 1);
    const baseW = RATING_WIDTH[Math.max(0, Math.min(5, rating))];
    const w = Math.round(baseW * Math.max(0.55, Math.min(2.2, scale)));
    const h = Math.round(w * 0.625) + 42;
    if (pos.x < minX) minX = pos.x;
    if (pos.y < minY) minY = pos.y;
    if (pos.x + w > maxX) maxX = pos.x + w;
    if (pos.y + h > maxY) maxY = pos.y + h;
    return { id, it, x: pos.x, y: pos.y, w, h, rating };
  });

  const pad = 48;
  const offX = -minX + pad;
  const offY = -minY + pad;
  const worldW = Math.max(760, maxX - minX + pad * 2);
  const worldH = Math.max(460, maxY - minY + pad * 2);

  const cardsHtml = cards.map((c) => {
    const strokes = doodles[c.id] || [];
    const svgInner = strokes.map((s) => {
      const pts = (s.pts || []).map(([nx, ny]) => `${(nx * 1000).toFixed(1)},${(ny * 625).toFixed(1)}`).join(' ');
      return `<polyline points="${pts}" fill="none" stroke="${esc(s.color || '#ea580c')}" stroke-width="${Number(s.width || 6)}" stroke-opacity="${Number(s.opacity ?? 0.92)}" stroke-linecap="round" stroke-linejoin="round" />`;
    }).join('');
    const note = (notes[c.id] || '').trim();
    const stars = c.rating > 0 ? '★'.repeat(c.rating) : '';
    return `
      <article class="baked-pin-card" style="left:${c.x + offX}px;top:${c.y + offY}px;width:${c.w}px;z-index:${10 + c.rating * 10}">
        <div class="baked-pin-img-wrap">
          <img src="${esc(c.it.thumb_file)}" alt="${esc(c.it.name)}" loading="lazy" />
          ${svgInner ? `<svg class="baked-doodle-svg" viewBox="0 0 1000 625" preserveAspectRatio="none" aria-hidden="true">${svgInner}</svg>` : ''}
        </div>
        <div class="baked-pin-cap">
          <strong>${esc(c.it.name)}</strong>
          <span>${stars}</span>
        </div>
        ${note ? `<p class="baked-pin-note">${esc(note)}</p>` : ''}
      </article>
    `;
  }).join('');

  const cardLookup = new Map(cards.map((c) => [c.id, c]));
  const stringsSvg = strings.map((s) => {
    const a = cardLookup.get(s.from);
    const b = cardLookup.get(s.to);
    if (!a || !b) return '';
    const p1x = a.x + offX + a.w * (s.ax ?? 0.5);
    const p1y = a.y + offY + a.h * (s.ay ?? 0.35);
    const p2x = b.x + offX + b.w * (s.bx ?? 0.5);
    const p2y = b.y + offY + b.h * (s.by ?? 0.35);
    const dist = Math.hypot(p2x - p1x, p2y - p1y);
    const sag = Math.min(95, Math.max(18, dist * 0.14));
    const mx = (p1x + p2x) / 2;
    const my = (p1y + p2y) / 2 + sag;
    const lx = 0.25 * p1x + 0.5 * mx + 0.25 * p2x;
    const ly = 0.25 * p1y + 0.5 * my + 0.25 * p2y;
    const col = esc(s.color || '#dc2626');
    let labelSvg = '';
    if (s.label) {
      const lw = Math.max(50, s.label.length * 7.2 + 16);
      labelSvg = `<rect x="${lx - lw / 2}" y="${ly - 11}" width="${lw}" height="22" rx="2" fill="#ffffff" stroke="#1a1a18" stroke-width="1" />
        <text x="${lx}" y="${ly + 4}" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" font-weight="700" fill="#1a1a18">${esc(s.label)}</text>`;
    }
    return `
      <path d="M ${p1x} ${p1y} Q ${mx} ${my} ${p2x} ${p2y}" fill="none" stroke="${col}" stroke-width="2.2" />
      <circle cx="${p1x}" cy="${p1y}" r="5" fill="${col}" stroke="#fff" stroke-width="1.5" />
      <circle cx="${p2x}" cy="${p2y}" r="5" fill="${col}" stroke="#fff" stroke-width="1.5" />
      ${labelSvg}
    `;
  }).join('');

  mount.innerHTML = `
    <div class="baked-board-viewport">
      <div class="baked-board-world" style="width:${worldW}px;height:${worldH}px">
        ${cardsHtml}
        <svg class="baked-strings-svg" viewBox="0 0 ${worldW} ${worldH}" aria-hidden="true">${stringsSvg}</svg>
      </div>
    </div>
  `;

  const doodleCount = Object.values(doodles).filter((arr) => arr && arr.length).length;
  if (statusEl) statusEl.textContent = `Baked ${conceptId} Moodboard Active`;
  if (metaEl) metaEl.textContent = `${cards.length} pinned · ${strings.length} strings · ${doodleCount} doodled`;
})();
