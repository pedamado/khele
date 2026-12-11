/**
 * Khēlē (khele) — GitHub Pages Hub Interactive Script
 * 1. Renders the interactive Periodic Strip (Model Metals -> 17 Rare Earth Elements).
 * 2. Powers the Socio-Chemical Typography Trial Console (staged scarcity, carbon bond order, TLC/UV lens).
 */

(() => {
  'use strict';

  const ELEMENTS = [
    { z: 26, sym: 'Fe', en: 'Iron', pt: 'Ferro', kind: 'model', poc: false,
      cat: 'Model Screening Metal (Abundant)',
      role: 'Cheap, widely available transition metal used in Task 2 initial chelation screening before testing rare lanthanides.',
      khele: 'Anchors v0.1-Fe prototype trials: establishes base modular letter geometry and reversible attachment hooks.' },
    { z: 29, sym: 'Cu', en: 'Copper', pt: 'Cobre', kind: 'model', poc: false,
      cat: 'Model Screening Metal (Abundant)',
      role: 'Second bench screening metal used to validate ligand selectivity, stoichiometry, and protecting-group synthesis stages.',
      khele: 'Anchors v0.2-Cu trials: introduces bidentate contextual ligatures and dual-hook bonding rules.' },
    { z: 21, sym: 'Sc', en: 'Scandium', pt: 'Escândio', kind: 'ree', poc: false,
      cat: 'Rare Earth Element (Group 3)',
      role: 'Ultra-lightweight aerospace alloys and solid-oxide fuel cells.',
      khele: 'Included in iChem4M critical raw materials mapping (Task 1.4 / 5.3).' },
    { z: 39, sym: 'Y', en: 'Yttrium', pt: 'Ítrio', kind: 'ree', poc: false,
      cat: 'Rare Earth Element (Group 3 · HREE)',
      role: 'LED phosphors, lasers, superconductors, and high-temperature ceramics.',
      khele: 'Key candidate for luminescent/optical color-palette metaphors in Task 5.3.' },
    { z: 57, sym: 'La', en: 'Lanthanum', pt: 'Lantânio', kind: 'ree', poc: false,
      cat: 'Lanthanide (LREE)',
      role: 'Hybrid vehicle NiMH batteries, optical camera lenses, and cracking catalysts.',
      khele: 'Opens the lanthanide series; inspires baseline trivalent ion-binding module proportions.' },
    { z: 58, sym: 'Ce', en: 'Cerium', pt: 'Cério', kind: 'ree', poc: false,
      cat: 'Lanthanide (LREE)',
      role: 'Catalytic converters, UV-filtering glass, and precision optical polishing.',
      khele: 'Informs redox/photocatalytic clean-up themes linking Task 2 and Task 3.' },
    { z: 59, sym: 'Pr', en: 'Praseodymium', pt: 'Praseodímio', kind: 'ree', poc: false,
      cat: 'Lanthanide (LREE)',
      role: 'High-strength magnets for EVs/wind turbines and specialized yellow glass.',
      khele: 'Part of clean-mobility magnet narrative in Task 5.3 data visualizations.' },
    { z: 60, sym: 'Nd', en: 'Neodymium', pt: 'Neodímio', kind: 'ree', poc: false,
      cat: 'Lanthanide (LREE)',
      role: 'Core of NdFeB permanent magnets powering wind turbines, EV motors, and audio transducers.',
      khele: 'Direct conceptual reference for magnetic particle attraction in p5.js ductus trials.' },
    { z: 61, sym: 'Pm', en: 'Promethium', pt: 'Promécio', kind: 'ree', poc: false,
      cat: 'Lanthanide (Radioactive)',
      role: 'Artificial/trace radioactive lanthanide used in miniature nuclear batteries.',
      khele: 'Illustrates extreme elemental scarcity in the periodic table of CRMs.' },
    { z: 62, sym: 'Sm', en: 'Samarium', pt: 'Samário', kind: 'ree', poc: false,
      cat: 'Lanthanide (LREE)',
      role: 'High-temperature SmCo permanent magnets and precision defense/aerospace actuators.',
      khele: 'Supports thermal-stability narratives across iChem4M activities.' },
    { z: 63, sym: 'Eu', en: 'Europium', pt: 'Európio', kind: 'ree', poc: true,
      cat: 'Task 2 Proof-of-Concept Lanthanide (LREE)',
      role: 'Most accessible lanthanide for Task 2 chelation proof of concept; exhibits intense red luminescence under UV light when complexed.',
      khele: 'Anchors v1.0-Eu milestone: UV-activated COLR layer shifts, scarce character limits, and luminescent exhibition specimens.' },
    { z: 64, sym: 'Gd', en: 'Gadolinium', pt: 'Gadolínio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Clinical MRI contrast agents—historically the classic real-world case for safe metal chelation.',
      khele: 'Directly connects Prof. Alexandra Gaspar’s medicinal-chemistry rigor to safe, non-toxic chelators.' },
    { z: 65, sym: 'Tb', en: 'Terbium', pt: 'Térbio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Green phosphors in solid-state lighting and high-performance magnet additives.',
      khele: 'Inspires green sustainability palettes alongside Europium red emission.' },
    { z: 66, sym: 'Dy', en: 'Dysprosium', pt: 'Disprósio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Critical additive keeping EV and wind-turbine magnets stable at high temperatures.',
      khele: 'Highlights HREE supply bottleneck in EU Critical Raw Materials policy.' },
    { z: 67, sym: 'Ho', en: 'Holmium', pt: 'Hólmio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Highest magnetic moment of any naturally occurring element; medical lasers.',
      khele: 'Informs high-density magnetic cluster states in kinetic font prototypes.' },
    { z: 68, sym: 'Er', en: 'Erbium', pt: 'Érbio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Fiber-optic telecommunications amplifiers enabling global internet data transfer.',
      khele: 'Links digital communication infrastructure back to physical rare earth extraction.' },
    { z: 69, sym: 'Tm', en: 'Thulium', pt: 'Túlio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Portable X-ray sources and surgical solid-state lasers.',
      khele: 'Represents ultra-rare heavy lanthanides in citizen-science comparison decks.' },
    { z: 70, sym: 'Yb', en: 'Ytterbium', pt: 'Itérbio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'Optical atomic clocks, fiber lasers, and stress-gauge sensors.',
      khele: 'Resonates with time/precision measurement in variable-axis timelines.' },
    { z: 71, sym: 'Lu', en: 'Lutetium', pt: 'Lutécio', kind: 'ree', poc: false,
      cat: 'Lanthanide (HREE)',
      role: 'PET scan scintillator crystals and specialized petroleum catalysts.',
      khele: 'Closes the lanthanide block; reinforces scarcity and high-value clinical applications.' }
  ];

  const stripEl = document.getElementById('periodic-strip');
  const readoutEl = document.getElementById('element-readout');

  let selectedZ = 63; // Default to 63 Eu (Europium — Task 2 proof of concept)

  function renderStrip() {
    if (!stripEl) return;
    stripEl.innerHTML = '';
    ELEMENTS.forEach((el, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'el-tile';
      btn.dataset.z = String(el.z);
      btn.dataset.kind = el.kind;
      btn.dataset.poc = String(el.poc);
      btn.setAttribute('aria-pressed', el.z === selectedZ ? 'true' : 'false');
      btn.innerHTML =
        `<span class="el-num">${el.z}</span>` +
        `<span class="el-sym">${el.sym}</span>` +
        `<span class="el-name">${el.en}</span>`;

      btn.addEventListener('click', () => selectElement(el.z));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && idx < ELEMENTS.length - 1) {
          e.preventDefault();
          const next = stripEl.children[idx + 1];
          next.focus();
          selectElement(ELEMENTS[idx + 1].z);
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          e.preventDefault();
          const prev = stripEl.children[idx - 1];
          prev.focus();
          selectElement(ELEMENTS[idx - 1].z);
        }
      });

      stripEl.appendChild(btn);
    });
  }

  function selectElement(z) {
    selectedZ = z;
    const el = ELEMENTS.find((item) => item.z === z) || ELEMENTS[0];
    if (stripEl) {
      Array.from(stripEl.children).forEach((btn) => {
        btn.setAttribute('aria-pressed', Number(btn.dataset.z) === z ? 'true' : 'false');
      });
    }
    if (readoutEl) {
      readoutEl.innerHTML = `
        <div class="readout-badge ${el.poc ? 'is-poc' : ''}">
          <span class="el-num">${el.z}</span>
          <strong class="el-sym">${el.sym}</strong>
        </div>
        <div class="readout-meta">
          <p class="readout-cat">${el.cat}</p>
          <h3>${el.en} (${el.pt})</h3>
          <p class="readout-desc">
            <strong>Science / Tech:</strong> ${el.role}<br>
            <strong>In Khēlē:</strong> ${el.khele}
          </p>
        </div>
      `;
    }
  }

  // --- Socio-Chemical Typography Trial Console ---
  const specimenInput = document.getElementById('specimen-input');
  const specimenOutput = document.getElementById('specimen-output');
  const specimenBay = document.getElementById('specimen-bay');
  const bayStageTag = document.getElementById('bay-stage-tag');
  const trialExplanation = document.getElementById('trial-explanation');
  const stoichTelemetry = document.getElementById('stoich-telemetry');
  const bondSlider = document.getElementById('bond-slider');
  const bondReadout = document.getElementById('bond-readout');
  const connectorMeter = document.getElementById('connector-meter');
  const resetBtn = document.getElementById('reset-trial');
  const stageBtns = document.querySelectorAll('[data-stage]');
  const lensBtns = document.querySelectorAll('[data-lens]');

  const DEFAULT_TEXT = 'CHELATION · EUROPIUM 63';
  const STATE = {
    text: DEFAULT_TEXT,
    stage: 'fe',
    bond: 2,
    lens: 'visible'
  };

  const BOND_INFO = {
    1: { label: 'Single (C–C · Alcano · 6 hooks)', free: '6/6 FREE', tracking: '0.12em', weight: '400', stretch: '100%' },
    2: { label: 'Double (C=C · Alceno · 4 hooks)', free: '4/6 FREE', tracking: '0.03em', weight: '500', stretch: '92%' },
    3: { label: 'Triple (C≡C · Alcino · 2 hooks)', free: '2/6 FREE', tracking: '-0.03em', weight: '700', stretch: '85%' }
  };

  const STAGE_INFO = {
    fe: {
      tag: 'STAGE: v0.1-Fe · UNRESTRICTED MODEL SCREENING',
      desc: 'All characters remain accessible (Iron model metal): baseline modular stoichiometry without scarcity limits.'
    },
    cu: {
      tag: 'STAGE: v0.2-Cu · BIDENTATE CONTEXTUAL HOOKS',
      desc: 'Simulates protecting/deprotecting hooks: chelating vowels & target ion symbols [Eu/Fe/Cu] bind with contextual brackets.'
    },
    eu: {
      tag: 'STAGE: v1.0-Eu · RARE EARTH SCARCITY & EXTRACTION',
      desc: 'Evokes Critical Raw Material scarcity: abundant filler letters mute while rare lanthanide tokens (E, U, L, N, C, 6, 3) are selectively extracted.'
    }
  };

  function escapeHtml(ch) {
    if (ch === '&') return '&amp;';
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    return ch;
  }

  function renderTrial() {
    if (!specimenOutput || !specimenBay) return;
    const raw = STATE.text || '';
    const bondCfg = BOND_INFO[STATE.bond];
    const stageCfg = STAGE_INFO[STATE.stage];

    specimenBay.style.setProperty('--bond-tracking', bondCfg.tracking);
    specimenBay.style.setProperty('--bond-weight', bondCfg.weight);
    specimenBay.style.setProperty('--bond-stretch', bondCfg.stretch);
    specimenBay.dataset.lens = STATE.lens;

    if (bondReadout) bondReadout.textContent = bondCfg.label;
    if (connectorMeter) connectorMeter.textContent = bondCfg.free;
    if (bayStageTag) bayStageTag.textContent = `${stageCfg.tag} · LENS: ${STATE.lens.toUpperCase()}`;
    if (trialExplanation) trialExplanation.textContent = stageCfg.desc;

    let activeCount = 0;
    let totalLetters = 0;
    const RARE_SET = new Set(['E', 'U', 'L', 'A', 'N', 'C', 'H', 'O', '6', '3']);
    const PHENOL_SET = new Set(['O', 'H', 'C', 'E', 'U']);

    const html = Array.from(raw).map((ch) => {
      const upper = ch.toUpperCase();
      const isAlphaNum = /[A-Z0-9]/.test(upper);
      if (isAlphaNum) totalLetters += 1;

      const isPhenolReveal = STATE.lens === 'tlc' && PHENOL_SET.has(upper);

      if (STATE.stage === 'fe') {
        if (isAlphaNum) activeCount += 1;
        return isPhenolReveal
          ? `<span class="glyph-phenol">${escapeHtml(ch)}</span>`
          : escapeHtml(ch);
      }

      if (STATE.stage === 'cu') {
        if (isAlphaNum) activeCount += 1;
        if (['E', 'U', 'C', 'L'].includes(upper)) {
          return `<span class="glyph-chelated">⟨${escapeHtml(ch)}⟩</span>`;
        }
        return isPhenolReveal
          ? `<span class="glyph-phenol">${escapeHtml(ch)}</span>`
          : escapeHtml(ch);
      }

      // Stage 'eu': Rare Earth scarcity filter (reversible)
      if (!isAlphaNum) return escapeHtml(ch);
      if (RARE_SET.has(upper)) {
        activeCount += 1;
        return `<span class="glyph-chelated">${escapeHtml(ch)}</span>`;
      }
      return `<span class="glyph-muted">${escapeHtml(ch)}</span>`;
    }).join('');

    specimenOutput.innerHTML = html || '<span class="glyph-muted">Type to test reaction…</span>';

    if (stoichTelemetry) {
      const ratio = totalLetters ? Math.round((activeCount / totalLetters) * 100) : 0;
      stoichTelemetry.textContent = `Stoichiometry: ${activeCount}/${totalLetters} active moles (${ratio}%)`;
    }
  }

  if (specimenInput) {
    specimenInput.addEventListener('input', (e) => {
      STATE.text = e.target.value;
      renderTrial();
    });
  }

  if (bondSlider) {
    bondSlider.addEventListener('input', (e) => {
      STATE.bond = Number(e.target.value);
      renderTrial();
    });
  }

  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.stage = btn.dataset.stage;
      stageBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderTrial();
    });
  });

  lensBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      STATE.lens = btn.dataset.lens;
      lensBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderTrial();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      STATE.text = DEFAULT_TEXT;
      STATE.stage = 'fe';
      STATE.bond = 2;
      STATE.lens = 'visible';
      if (specimenInput) specimenInput.value = DEFAULT_TEXT;
      if (bondSlider) bondSlider.value = '2';
      stageBtns.forEach((b) => {
        const active = b.dataset.stage === 'fe';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      lensBtns.forEach((b) => {
        const active = b.dataset.lens === 'visible';
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderTrial();
    });
  }

  renderStrip();
  selectElement(63);
  renderTrial();
})();
