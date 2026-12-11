/**
 * Khēlē (khele) — Chronological Process Gallery Controller
 * Supports full-text search, category pills, tag chips, edition mode (curated/bw/all),
 * chronological sorting, and accessible keyboard lightbox with Color/Monochrome switching.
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
  const lbCaption = document.getElementById('lb-caption');
  const lbVariants = document.getElementById('lb-variants');
  const lbTags = document.getElementById('lb-tags');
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

  function getUniqueCategories() {
    const set = new Set();
    DATA.entries.forEach((entry) => {
      entry.photos.forEach((p) => set.add(p.category));
    });
    return ['All', ...Array.from(set)];
  }

  function getUniqueTags() {
    const counts = new Map();
    DATA.entries.forEach((entry) => {
      entry.photos.forEach((p) => {
        p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, count]) => ({ tag, count }));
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
    allBtn.textContent = 'all tags';
    allBtn.setAttribute('aria-pressed', STATE.tag === 'all' ? 'true' : 'false');
    allBtn.addEventListener('click', () => {
      STATE.tag = 'all';
      renderTagChips();
      renderFeed();
    });
    tagChipsEl.appendChild(allBtn);

    getUniqueTags().forEach(({ tag, count }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tag-chip ${STATE.tag === tag ? 'is-active' : ''}`;
      btn.textContent = `#${tag} (${count})`;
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
          editionLabel: photo.variants.length > 1 ? `${photo.variants.length} editions` : 'Color',
          displayTitle: photo.title,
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
        editionLabel: v.label,
        displayTitle: `${photo.title} — ${v.label}`,
        variants: photo.variants
      }));
    }

    // 'all': show every WebP frame flat (28 total)
    return photo.variants.map((v) => ({
      entry,
      photo,
      displaySrc: v.src,
      editionLabel: v.label,
      displayTitle: v.label === 'Color' ? photo.title : `${photo.title} — ${v.label}`,
      variants: photo.variants
    }));
  }

  function matchesFilter(item) {
    const { entry, photo, editionLabel } = item;
    if (STATE.category !== 'All' && photo.category !== STATE.category) {
      return false;
    }
    if (STATE.tag !== 'all' && !photo.tags.includes(STATE.tag)) {
      return false;
    }
    if (STATE.query.trim()) {
      const q = STATE.query.trim().toLowerCase();
      const haystack = [
        entry.id,
        entry.title,
        entry.phase,
        entry.eventType,
        entry.location,
        entry.summary,
        entry.participants.join(' '),
        photo.title,
        photo.caption,
        photo.category,
        photo.tags.join(' '),
        editionLabel
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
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

    let matchedEntriesCount = 0;

    sortedEntries.forEach((entry) => {
      const expanded = [];
      entry.photos.forEach((p) => {
        expandPhotoByEdition(entry, p).forEach((item) => {
          if (matchesFilter(item)) expanded.push(item);
        });
      });

      if (!expanded.length) return;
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
          <p class="log-type">${entry.eventType}</p>
          <p class="log-location">${entry.location}</p>
        </div>
        <div class="log-body-col">
          <h3>${entry.title}</h3>
          <p class="log-summary">${entry.summary}</p>
          <p class="log-participants"><strong>Participants:</strong> ${entry.participants.join(' · ')}</p>
        </div>
      `;

      const grid = document.createElement('div');
      grid.className = 'photo-grid';

      expanded.forEach((item) => {
        const flatIdx = visibleFlatItems.length;
        visibleFlatItems.push(item);

        const card = document.createElement('figure');
        card.className = 'photo-card';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'photo-trigger';
        btn.setAttribute('aria-label', `Inspect ${item.displayTitle}`);
        btn.innerHTML = `
          <img src="${item.displaySrc}" alt="${item.photo.alt}" width="${item.photo.width}" height="${item.photo.height}" loading="lazy">
          <span class="photo-edition-badge">${item.editionLabel}</span>
        `;
        btn.addEventListener('click', () => openLightbox(flatIdx));

        const body = document.createElement('figcaption');
        body.className = 'photo-body';
        body.innerHTML = `
          <div class="photo-top">
            <span class="atomic-num">${entry.id} · #${item.photo.index}</span>
            <span class="photo-cat">${item.photo.category}</span>
          </div>
          <h4 class="photo-title">${item.displayTitle}</h4>
          <p class="photo-caption">${item.photo.caption}</p>
        `;

        const tagRow = document.createElement('div');
        tagRow.className = 'card-tags';
        item.photo.tags.forEach((t) => {
          const tBtn = document.createElement('button');
          tBtn.type = 'button';
          tBtn.className = 'mini-tag';
          tBtn.textContent = `#${t}`;
          tBtn.addEventListener('click', () => {
            STATE.tag = t;
            renderTagChips();
            renderFeed();
          });
          tagRow.appendChild(tBtn);
        });

        body.appendChild(tagRow);
        card.appendChild(btn);
        card.appendChild(body);
        grid.appendChild(card);
      });

      article.appendChild(header);
      article.appendChild(grid);
      feedEl.appendChild(article);
    });

    if (!visibleFlatItems.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = `<p>No photographs match the current filter combination.</p>`;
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

    if (lbMeta) {
      lbMeta.textContent = `${entry.id} · ${entry.displayDate} · #${photo.index} · ${photo.width}×${photo.height} WebP`;
    }
    if (lbImg) {
      lbImg.src = activeSrc;
      lbImg.alt = photo.alt;
    }
    if (lbTitle) lbTitle.textContent = photo.title;
    if (lbCaption) lbCaption.textContent = photo.caption;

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

    if (lbTags) {
      lbTags.innerHTML = '';
      photo.tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'mini-tag';
        span.textContent = `#${t}`;
        lbTags.appendChild(span);
      });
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
