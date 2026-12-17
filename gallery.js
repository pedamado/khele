/**
 * Khēlē (khele) — Chronological Process Gallery Controller
 * Supports multi-term search across non-visible per-photo metadata (people, processes,
 * techniques, machines, tags, descriptions), category pills, simple entry tag chips,
 * edition mode (curated/bw/all), chronological sorting, single-card rendering, and lightbox.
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
  const toggleFiltersBtn = document.getElementById('toggle-gallery-filters');
  const toggleFiltersLabel = document.getElementById('controls-title');
  const filterPanel = document.getElementById('gallery-filter-panel');
  const filterBadge = document.getElementById('gallery-filter-badge');
  const quickResetBtn = document.getElementById('gallery-quick-reset');
  const filterArchiveLink = document.querySelector('a[href="#controls"]');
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

  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function formatPhotoTooltip(photo) {
    const lines = [];
    const desc = photo.description || photo.alt || '';
    if (desc) lines.push(desc);
    if (photo.people && photo.people.length) {
      lines.push(`People: ${photo.people.join(', ')}`);
    }
    if (photo.processes && photo.processes.length) {
      lines.push(`Process: ${photo.processes.join(', ')}`);
    }
    if (photo.machines && photo.machines.length) {
      lines.push(`Equipment: ${photo.machines.join(', ')}`);
    }
    if (photo.tags && photo.tags.length) {
      lines.push(photo.tags.map((t) => `#${t}`).join(' '));
    }
    return lines.join('\n');
  }

  function applyPhotoMetaAttributes(el, photo) {
    if (!el || !photo) return;
    el.dataset.description = photo.description || '';
    el.dataset.people = (photo.people || []).join(', ');
    el.dataset.processes = (photo.processes || []).join(', ');
    el.dataset.machines = (photo.machines || []).join(', ');
    el.dataset.tags = (photo.tags || []).join(', ');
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

  function entryMatchesQuery(entry, expandedItems, tokens) {
    const haystack = normalizeText([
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
    ].join(' '));
    return tokens.every((t) => haystack.includes(t));
  }

  function photoMatchesQuery(item, tokens) {
    const haystack = normalizeText([
      item.photo.index,
      item.photo.alt || '',
      item.photo.description || '',
      (item.photo.people || []).join(' '),
      (item.photo.processes || []).join(' '),
      (item.photo.machines || []).join(' '),
      (item.photo.tags || []).join(' '),
      item.variants.map((v) => v.label).join(' ')
    ].join(' '));
    return tokens.every((t) => haystack.includes(t));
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

    const tokens = normalizeText(STATE.query).trim().split(/\s+/).filter(Boolean);
    let matchedEntriesCount = 0;

    sortedEntries.forEach((entry) => {
      if (!entryMatchesFacets(entry)) return;

      const expanded = [];
      entry.photos.forEach((p) => {
        expandPhotoByEdition(entry, p).forEach((item) => expanded.push(item));
      });

      if (!expanded.length) return;

      let photosToRender = expanded;
      if (tokens.length) {
        const photoHits = expanded.filter((item) => photoMatchesQuery(item, tokens));
        if (photoHits.length) {
          photosToRender = photoHits;
        } else if (!entryMatchesQuery(entry, expanded, tokens)) {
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
        applyPhotoMetaAttributes(btn, item.photo);
        btn.setAttribute('aria-label', `${entry.id} frame #${item.photo.index}: ${item.photo.alt}`);

        const img = document.createElement('img');
        img.src = item.displaySrc;
        img.alt = item.photo.alt;
        img.width = item.photo.width;
        img.height = item.photo.height;
        img.loading = 'lazy';
        applyPhotoMetaAttributes(img, item.photo);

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

    updateFilterBadge();
  }

  function setFilterPanelOpen(isOpen) {
    if (!filterPanel || !toggleFiltersBtn) return;
    filterPanel.hidden = !isOpen;
    toggleFiltersBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (toggleFiltersLabel) {
      toggleFiltersLabel.textContent = isOpen ? 'Hide Filters & Search' : 'Show Filters & Search';
    }
  }

  function updateFilterBadge() {
    let activeCount = 0;
    if (STATE.query.trim()) activeCount += 1;
    if (STATE.category !== 'All') activeCount += 1;
    if (STATE.tag !== 'all') activeCount += 1;
    if (STATE.edition !== 'curated') activeCount += 1;
    if (STATE.sort !== 'newest') activeCount += 1;

    if (filterBadge) {
      filterBadge.hidden = activeCount === 0;
      filterBadge.textContent = `${activeCount} active`;
    }
    if (quickResetBtn) {
      quickResetBtn.hidden = activeCount === 0;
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
      applyPhotoMetaAttributes(lbImg, photo);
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
  if (quickResetBtn) quickResetBtn.addEventListener('click', resetFilters);
  if (toggleFiltersBtn && filterPanel) {
    toggleFiltersBtn.addEventListener('click', () => setFilterPanelOpen(filterPanel.hidden));
  }
  if (filterArchiveLink && filterPanel) {
    filterArchiveLink.addEventListener('click', () => setFilterPanelOpen(true));
  }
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
