/**
 * Khēlē (khele) — Chronological Process Gallery Controller
 * Supports entry search (including non-visible per-photo descriptions/tags), category pills,
 * simple entry tag chips, edition mode (curated/bw/all), chronological sorting,
 * single-card entry + contact-sheet rendering, and keyboard lightbox.
 */

(() => {
  'use strict';

  const DATA = window.KHELE_GALLERY || { entries: [] };
  const feedEl = document.getElementById('gallery-feed');
  const searchInput = document.getElementById('gallery-search');
  const categoryPillsEl = document.getElementById('category-pills');
  const tagChipsEl = document.getElementById('tag-chips');
  const telemetryEl = document.getElementById('gallery-telemetry');
  const resetBtn = document.getElementById('gallery-reset');
  const editionBtns = document.querySelectorAll('[data-edition]');
  const sortBtns = document.querySelectorAll('[data-sort]');

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lbMeta = document.getElementById('lb-meta');
  const lbImg = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbEdition = document.getElementById('lb-edition');
  const lbVariants = document.getElementById('lb-variants');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  const STATE = {
    query: '',
    category: 'All',
    tag: 'all',
    edition: 'curated', // 'curated' | 'bw' | 'all'
    sort: 'newest'      // 'newest' | 'oldest'
  };

  let visibleFlatItems = [];
  let currentLbIndex = -1;

  function formatPhotoTooltip(photo) {
    const desc = photo.description || photo.alt || '';
    const tagsText = (photo.tags || []).map((t) => `#${t}`).join(' ');
    return tagsText ? `${desc}\n${tagsText}` : desc;
  }

  function getUniqueCategories() {
    const set = new Set();
    DATA.entries.forEach((entry) => {
      if (entry.category) set.add(entry.category);
    });
    return ['All', ...Array.from(set)];
  }

  function getUniqueTags() {
    const set = new Set();
    DATA.entries.forEach((entry) => {
      (entry.tags || []).forEach((t) => set.add(t));
    });
    return Array.from(set);
  }

  function renderCategoryPills() {
    if (!categoryPillsEl) return;
    categoryPillsEl.innerHTML = '';
    getUniqueCategories().forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-pill ${STATE.category === cat ? 'is-active' : ''}`;
      btn.textContent = cat;
      btn.setAttribute('aria-pressed', STATE.category === cat ? 'true' : 'false');
      btn.addEventListener('click', () => {
        STATE.category = cat;
        renderCategoryPills();
        renderFeed();
      });
      categoryPillsEl.appendChild(btn);
    });
  }

  function renderTagChips() {
    if (!tagChipsEl) return;
    tagChipsEl.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = `tag-chip ${STATE.tag === 'all' ? 'is-active' : ''}`;
    allBtn.textContent = 'all';
    allBtn.setAttribute('aria-pressed', STATE.tag === 'all' ? 'true' : 'false');
    allBtn.addEventListener('click', () => {
      STATE.tag = 'all';
      renderTagChips();
      renderFeed();
    });
    tagChipsEl.appendChild(allBtn);

    getUniqueTags().forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tag-chip ${STATE.tag === tag ? 'is-active' : ''}`;
      btn.textContent = `#${tag}`;
      btn.setAttribute('aria-pressed', STATE.tag === tag ? 'true' : 'false');
      btn.addEventListener('click', () => {
        STATE.tag = STATE.tag === tag ? 'all' : tag;
        renderTagChips();
        renderFeed();
      });
      tagChipsEl.appendChild(btn);
    });
  }

  function expandPhotoByEdition(entry, photo) {
    if (STATE.edition === 'curated') {
      return [
        {
          entry,
          photo,
          displaySrc: photo.src,
          editionLabel: photo.variants.length > 1 ? `${photo.variants.length} ed.` : 'Color',
          showBadge: photo.variants.length > 1,
          variants: photo.variants
        }
      ];
    }

    if (STATE.edition === 'bw') {
      const bwVariants = photo.variants.filter((v) => v.label !== 'Color');
      return bwVariants.map((v) => ({
        entry,
        photo,
        displaySrc: v.src,
        editionLabel: 'B&W',
        showBadge: true,
        variants: photo.variants
      }));
    }

    // 'all': show every WebP frame flat
    return photo.variants.map((v) => ({
      entry,
      photo,
      displaySrc: v.src,
      editionLabel: v.label === 'Monochrome' ? 'B&W' : 'Color',
      showBadge: true,
      variants: photo.variants
    }));
  }

  function entryMatchesFacets(entry) {
    if (STATE.category !== 'All' && entry.category !== STATE.category) {
      return false;
    }
    if (STATE.tag !== 'all' && !(entry.tags || []).includes(STATE.tag)) {
      return false;
    }
    return true;
  }

  function entryMatchesQuery(entry, expandedItems, q) {
    const haystack = [
      entry.id,
      entry.title,
      entry.displayDate,
      entry.phase,
      entry.category,
      entry.eventType,
      entry.location,
      entry.summary,
      (entry.participants || []).join(' '),
      (entry.tags || []).join(' '),
      expandedItems.map((i) => i.variants.map((v) => v.label).join(' ')).join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }

  function photoMatchesQuery(item, q) {
    const haystack = [
      item.photo.index,
      item.photo.alt || '',
      item.photo.description || '',
      (item.photo.tags || []).join(' '),
      item.variants.map((v) => v.label).join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderFeed() {
    if (!feedEl) return;
    feedEl.innerHTML = '';
    visibleFlatItems = [];

    const sortedEntries = [...DATA.entries].sort((a, b) =>
      STATE.sort === 'newest'
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date)
    );

    const totalPossible = sortedEntries.reduce((sum, entry) => {
      return sum + entry.photos.reduce((s, p) => s + expandPhotoByEdition(entry, p).length, 0);
    }, 0);

    const q = STATE.query.trim().toLowerCase();
    let matchedEntriesCount = 0;

    sortedEntries.forEach((entry) => {
      if (!entryMatchesFacets(entry)) return;

      const expanded = [];
      entry.photos.forEach((p) => {
        expandPhotoByEdition(entry, p).forEach((item) => expanded.push(item));
      });

      if (!expanded.length) return;

      let photosToRender = expanded;
      if (q) {
        const photoHits = expanded.filter((item) => photoMatchesQuery(item, q));
        if (photoHits.length) {
          photosToRender = photoHits;
        } else if (!entryMatchesQuery(entry, expanded, q)) {
          return;
        }
      }

      matchedEntriesCount += 1;

      const article = document.createElement('article');
      article.className = 'log-entry';
      article.id = entry.id.toLowerCase();

      const header = document.createElement('header');
      header.className = 'log-entry-header';
      header.innerHTML = `
        <div class="log-meta-col">
          <span class="log-badge">${entry.id}</span>
          <p class="log-date">${entry.displayDate}</p>
          <p class="log-phase">${entry.phase}</p>
          <p class="log-type">${entry.category || entry.eventType}</p>
          <p class="log-location">${entry.location}</p>
        </div>
        <div class="log-body-col">
          <h3>${entry.title}</h3>
          <p class="log-summary">${entry.summary}</p>
          <p class="log-participants"><strong>Participants:</strong> ${entry.participants.join(' · ')}</p>
        </div>
      `;

      const bodyCol = header.querySelector('.log-body-col');
      if (bodyCol && entry.tags && entry.tags.length) {
        const tagRow = document.createElement('div');
        tagRow.className = 'entry-tags';
        entry.tags.forEach((t) => {
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          tBtn.className = `mini-tag ${STATE.tag === t ? 'is-active' : ''}`;
          tBtn.textContent = `#${t}`;
          tBtn.setAttribute('aria-pressed', STATE.tag === t ? 'true' : 'false');
          tBtn.addEventListener('click', () => {
            STATE.tag = STATE.tag === t ? 'all' : t;
            renderTagChips();
            renderFeed();
          });
          tagRow.appendChild(tBtn);
        });
        bodyCol.appendChild(tagRow);
      }

      const galleryBody = document.createElement('div');
      galleryBody.className = 'entry-gallery';

      const bar = document.createElement('div');
      bar.className = 'entry-gallery-bar';
      bar.innerHTML = `
        <span>${photosToRender.length} frames</span>
        <span>Click any frame to inspect</span>
      `;

      const grid = document.createElement('div');
      grid.className = 'photo-grid';

      photosToRender.forEach((item) => {
        const flatIdx = visibleFlatItems.length;
        visibleFlatItems.push(item);

        const tile = document.createElement('div');
        tile.className = 'photo-tile';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'photo-trigger';
        btn.title = formatPhotoTooltip(item.photo);
        btn.dataset.description = item.photo.description || '';
        btn.dataset.tags = (item.photo.tags || []).join(', ');
        btn.setAttribute('aria-label', `${entry.id} frame #${item.photo.index}: ${item.photo.alt}`);

        const img = document.createElement('img');
        img.src = item.displaySrc;
        img.alt = item.photo.alt;
        img.width = item.photo.width;
        img.height = item.photo.height;
        img.loading = 'lazy';
        img.dataset.description = item.photo.description || '';
        img.dataset.tags = (item.photo.tags || []).join(', ');

        const idxBadge = document.createElement('span');
        idxBadge.className = 'photo-index-badge';
        idxBadge.textContent = `#${item.photo.index}`;

        btn.appendChild(img);
        btn.appendChild(idxBadge);

        if (item.showBadge) {
          const edBadge = document.createElement('span');
          edBadge.className = 'photo-edition-badge';
          edBadge.textContent = item.editionLabel;
          btn.appendChild(edBadge);
        }

        btn.addEventListener('click', () => openLightbox(flatIdx));

        tile.appendChild(btn);
        grid.appendChild(tile);
      });

      galleryBody.appendChild(bar);
      galleryBody.appendChild(grid);
      article.appendChild(header);
      article.appendChild(galleryBody);
      feedEl.appendChild(article);
    });

    if (!visibleFlatItems.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `<p>No log entries match the current filter combination.</p>`;
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn-secondary';
      clearBtn.textContent = 'Reset All Filters';
      clearBtn.addEventListener('click', resetFilters);
      empty.appendChild(clearBtn);
      feedEl.appendChild(empty);
    }

    if (telemetryEl) {
      telemetryEl.textContent = `Showing ${visibleFlatItems.length} of ${totalPossible} frames across ${matchedEntriesCount} chronological log ${matchedEntriesCount === 1 ? 'entry' : 'entries'}.`;
    }
  }

  function openLightbox(idx) {
    if (!lightbox || !visibleFlatItems[idx]) return;
    currentLbIndex = idx;
    updateLightboxContent(visibleFlatItems[idx].displaySrc);
    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  function updateLightboxContent(activeSrc) {
    const item = visibleFlatItems[currentLbIndex];
    if (!item) return;
    const { entry, photo, variants } = item;
    const activeVariant = variants.find((v) => v.src === activeSrc) || variants[0];

    if (lbMeta) {
      lbMeta.textContent = `${entry.id} · ${entry.displayDate} · Frame #${photo.index} · ${photo.width}×${photo.height} WebP`;
    }
    if (lbImg) {
      lbImg.src = activeSrc;
      lbImg.alt = photo.alt;
      lbImg.title = formatPhotoTooltip(photo);
      lbImg.dataset.description = photo.description || '';
      lbImg.dataset.tags = (photo.tags || []).join(', ');
    }
    if (lbTitle) lbTitle.textContent = `${entry.id} — ${entry.title}`;
    if (lbEdition) {
      lbEdition.textContent = `${activeVariant ? activeVariant.label : 'Color'} · ${currentLbIndex + 1} / ${visibleFlatItems.length}`;
    }

    if (lbVariants) {
      lbVariants.innerHTML = '';
      if (variants.length > 1) {
        variants.forEach((v) => {
          const vBtn = document.createElement('button');
          vBtn.type = 'button';
          vBtn.className = `filter-pill ${v.src === activeSrc ? 'is-active' : ''}`;
          vBtn.textContent = v.label;
          vBtn.setAttribute('aria-pressed', v.src === activeSrc ? 'true' : 'false');
          vBtn.addEventListener('click', () => updateLightboxContent(v.src));
          lbVariants.appendChild(vBtn);
        });
      }
    }

    if (lbPrev) lbPrev.disabled = currentLbIndex <= 0;
    if (lbNext) lbNext.disabled = currentLbIndex >= visibleFlatItems.length - 1;
  }

  function resetFilters() {
    STATE.query = '';
    STATE.category = 'All';
    STATE.tag = 'all';
    STATE.edition = 'curated';
    STATE.sort = 'newest';
    if (searchInput) searchInput.value = '';
    editionBtns.forEach((b) => {
      const active = b.dataset.edition === 'curated';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    sortBtns.forEach((b) => {
      const active = b.dataset.sort === 'newest';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderCategoryPills();
    renderTagChips();
    renderFeed();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      STATE.query = e.target.value;
      renderFeed();
    });
  }

  editionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.edition = btn.dataset.edition;
      editionBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderFeed();
    });
  });

  sortBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.sort = btn.dataset.sort;
      sortBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderFeed();
    });
  });

  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  if (lbClose) lbClose.addEventListener('click', () => lightbox.close());
  if (lbPrev) {
    lbPrev.addEventListener('click', () => {
      if (currentLbIndex > 0) openLightbox(currentLbIndex - 1);
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', () => {
      if (currentLbIndex < visibleFlatItems.length - 1) openLightbox(currentLbIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' && currentLbIndex > 0) {
        e.preventDefault();
        openLightbox(currentLbIndex - 1);
      } else if (e.key === 'ArrowRight' && currentLbIndex < visibleFlatItems.length - 1) {
        e.preventDefault();
        openLightbox(currentLbIndex + 1);
      }
    });
  }

  renderCategoryPills();
  renderTagChips();
  renderFeed();
})();
