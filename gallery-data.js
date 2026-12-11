/**
 * Khēlē (khele) — Chronological Process Log & Gallery Data
 * Add new chronological entries (lab visits, typographic trials, workshops, exhibitions)
 * to `window.KHELE_GALLERY.entries`.
 */

window.KHELE_GALLERY = {
  entries: [
    {
      id: 'LOG-01',
      date: '2026-12-10',
      displayDate: '10 December 2026',
      phase: 'Phase 01 · Lab Immersion',
      category: 'Lab Visit',
      eventType: 'Residency Visit',
      title: 'First Resident Visit — Organic Chemistry Lab (CIQUP / FCUP)',
      location: 'Department of Chemistry, FCUP / CIQUP — Prof. Alexandra Gaspar’s Laboratory',
      participants: [
        'Prof. Alexandra Gaspar (Host, Task 2 Lead — CIQUP)',
        'PhD Grant Fellow (CIQUP)',
        'Samuel (CIQUP)',
        'Camila Mangueira (i2ADS)',
        'Tiago Pinho (i2ADS)',
        'Pedro Amado (i2ADS)',
        'Fabrício Fava (Guest)'
      ],
      tags: ['lab-visit', 'chelation', 'synthesis', 'ciqup', 'i2ads'],
      cover: './assets/gallery/2026-12-10-ciqup-lab-visit/15-protected-maltol-fume-hood.webp',
      summary:
        'First resident visit by the i2ADS team to Prof. Alexandra Gaspar’s organic chemistry laboratory. Together with her PhD grant fellow and fellow Samuel, she introduced the team to how Task 2 designs biocompatible, reversible chelating molecules for lanthanide extraction: starting from natural scaffolds, using protecting groups to double chelating hooks in stages, balancing exact stoichiometry in moles, running pressurized microwave synthesis, separating phases, and verifying compounds via Thin-Layer Chromatography (TLC), UV inspection, and phenol-revealing reagents.',
      photos: [
        {
          id: 'log01-15',
          index: '15',
          alt: 'Molecular diagram drawn with black marker on transparent fume hood glass',
          description:
            'Hand-drawn molecular diagram on the fume hood glass illustrating a protected chelating scaffold—masking an active site so another region of the molecule can be modified before deprotection.',
          tags: ['diagram', 'chelation', 'protecting-group'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/15-protected-maltol-fume-hood.webp',
          width: 1920,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/15-protected-maltol-fume-hood.webp' }
          ]
        },
        {
          id: 'log01-01',
          index: '01',
          alt: 'Prof. Alexandra Gaspar sketching a molecular ring structure on a green laboratory benchtop',
          description:
            'Prof. Alexandra Gaspar sketching an organic chelator structure on the laboratory benchtop while explaining carbon bond geometry and staged synthesis.',
          tags: ['diagram', 'chelation', 'alexandra-gaspar'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/01-bench-molecule-sketch.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/01-bench-molecule-sketch.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/01-bench-molecule-sketch-bw.webp' }
          ]
        },
        {
          id: 'log01-02',
          index: '02',
          alt: 'Labeled glass solvent bottles for Methanol, Ethyl Acetate, and n-Hexane on the lab bench',
          description:
            'Glass solvent bottles on the synthesis bench—Methanol (CH₃OH), Ethyl Acetate, and n-Hexane (C₆H₁₄)—used across reaction media and TLC separation.',
          tags: ['solvents', 'reagents', 'tlc'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane-bw.webp' }
          ]
        },
        {
          id: 'log01-04',
          index: '04',
          alt: 'Blue-gloved hand holding an amber glass reaction vial containing a magnetic stir bar',
          description:
            'Gloved inspection of an amber reaction solution and PTFE magnetic stir bar during the bench walkthrough.',
          tags: ['synthesis', 'glassware', 'lab-safety'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/04-reaction-vial-gloved.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/04-reaction-vial-gloved.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/04-reaction-vial-gloved-bw.webp' }
          ]
        },
        {
          id: 'log01-05',
          index: '05',
          alt: 'Gloved hands connecting a glass spiral reflux condenser to a round-bottom flask',
          description:
            'Coupling a spiral water-cooled reflux condenser onto a round-bottom flask containing a yellow reaction mixture inside the fume hood.',
          tags: ['synthesis', 'reflux', 'glassware'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/05-reflux-condenser-setup.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/05-reflux-condenser-setup.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/05-reflux-condenser-setup-bw.webp' }
          ]
        },
        {
          id: 'log01-06',
          index: '06',
          alt: 'Digital display of a pressurized microwave synthesis reactor showing temperature, pressure, and power readouts',
          description:
            'Closed-vessel pressurized microwave synthesis reactor ramping temperature and pressure (59 °C, 1 PSI, 150 W) to accelerate organic chelation reactions.',
          tags: ['microwave', 'synthesis', 'equipment'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/06-cem-discover-microwave-reactor.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/06-cem-discover-microwave-reactor.webp' }
          ]
        },
        {
          id: 'log01-07',
          index: '07',
          alt: 'Two CIQUP researchers in white lab coats behind glassware and tubing at the fume hood',
          description:
            'Grant fellow Samuel and the CIQUP PhD grant fellow framed behind fume-hood tubing and glassware during synthesis.',
          tags: ['team', 'samuel', 'fume-hood'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/07-fume-hood-synthesis-samuel.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/07-fume-hood-synthesis-samuel.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/07-fume-hood-synthesis-samuel-bw.webp' }
          ]
        },
        {
          id: 'log01-08',
          index: '08',
          alt: 'CIQUP PhD grant fellow speaking across the laboratory bench framed by glassware',
          description:
            'CIQUP PhD grant fellow explaining reaction controls—time, pH, solvent selection, and temperature limits—during the induction.',
          tags: ['team', 'synthesis', 'induction'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/08-lab-fellow-bench-dialogue.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/08-lab-fellow-bench-dialogue.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/08-lab-fellow-bench-dialogue-bw.webp' }
          ]
        },
        {
          id: 'log01-09',
          index: '09',
          alt: 'Samuel pouring an amber solution into a glass separatory funnel steadied by Prof. Alexandra Gaspar',
          description:
            'Liquid-liquid extraction: pouring an amber reaction mixture into a glass separatory funnel to isolate target phases.',
          tags: ['extraction', 'synthesis', 'glassware'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/09-separatory-funnel-extraction.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/09-separatory-funnel-extraction.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/09-separatory-funnel-extraction-bw.webp' }
          ]
        },
        {
          id: 'log01-10',
          index: '10',
          alt: 'Researcher inspecting an amber-orange solution in a round-bottom flask against ambient light',
          description:
            'Visual check of reaction clarity and color change in a round-bottom flask held against the laboratory light.',
          tags: ['synthesis', 'glassware'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/10-round-bottom-flask-check.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/10-round-bottom-flask-check.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/10-round-bottom-flask-check-bw.webp' }
          ]
        },
        {
          id: 'log01-11',
          index: '11',
          alt: 'CIQUP researchers and i2ADS design researchers gathered around a separatory funnel at the lab bench',
          description:
            'Cross-disciplinary induction at the bench with CIQUP and i2ADS researchers discussing phase separation and synthesis steps.',
          tags: ['team', 'i2ads', 'induction'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/11-i2ads-team-lab-induction.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/11-i2ads-team-lab-induction.webp' }
          ]
        },
        {
          id: 'log01-12',
          index: '12',
          alt: 'Prof. Alexandra Gaspar walking Tiago Pinho, Camila Mangueira, and Pedro Amado through reagent bottles on the bench',
          description:
            'Prof. Alexandra Gaspar walking the i2ADS team (Tiago Pinho, Camila Mangueira, Pedro Amado) through solvent roles and synthesis controls.',
          tags: ['team', 'i2ads', 'alexandra-gaspar'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/12-alexandra-gaspar-bench-walkthrough.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/12-alexandra-gaspar-bench-walkthrough.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/12-alexandra-gaspar-bench-walkthrough-bw.webp' }
          ]
        },
        {
          id: 'log01-13',
          index: '13',
          alt: 'Amber glass reagent bottles labeled Metanol, CH2Cl2, and DMF with hazard pictograms',
          description:
            'Amber bottles for analytical-grade Metanol, dichloromethane (CH₂Cl₂), and DMF—highlighting why Task 2 prioritizes greener, biocompatible chelation.',
          tags: ['reagents', 'solvents', 'sustainability'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf-bw.webp' }
          ]
        }
      ]
    }
  ]
};
