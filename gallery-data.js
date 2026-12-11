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
          alt: 'Molecular diagram drawn on fume hood glass',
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
          alt: 'Prof. Alexandra Gaspar sketching a molecular structure on the lab benchtop',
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
          alt: 'Labeled glass solvent bottles on the laboratory bench',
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
          alt: 'Gloved hand holding an amber reaction vial',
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
          alt: 'Gloved hands assembling a reflux condenser and round-bottom flask',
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
          alt: 'Pressurized microwave synthesis reactor digital display',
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
          alt: 'Two chemistry researchers behind glassware inside the fume hood',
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
          alt: 'CIQUP grant fellow speaking across the laboratory bench',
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
          alt: 'Pouring a solution into a separatory funnel during phase separation',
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
          alt: 'Researcher inspecting a round-bottom flask against ambient light',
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
          alt: 'CIQUP and i2ADS teams gathered around the laboratory bench',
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
          alt: 'Prof. Alexandra Gaspar and i2ADS researchers discussing reagents at the bench',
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
          alt: 'Amber glass reagent bottles on the laboratory shelf',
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
