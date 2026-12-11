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
      cover: './assets/gallery/2026-12-10-ciqup-lab-visit/15-protected-maltol-fume-hood.webp',
      summary:
        'First resident visit by the i2ADS team to Prof. Alexandra Gaspar’s organic chemistry laboratory. Together with her PhD grant fellow and fellow Samuel, she introduced the team to how Task 2 designs biocompatible, reversible chelating molecules for lanthanide extraction: starting from natural scaffolds such as Maltol, using protecting groups to double chelating hooks in stages, balancing exact stoichiometry in moles, running pressurized microwave synthesis (CEM Discover 2.0), separating phases, and verifying compounds via Thin-Layer Chromatography (TLC), UV inspection, and phenol-revealing reagents.',
      photos: [
        {
          id: 'log01-15',
          index: '15',
          title: 'Benzyl-Protected Maltol on Fume Hood Glass',
          caption:
            'Hand-drawn chemical diagram on the fume hood glass illustrating a benzyl-protected Maltol derivative—masking an active chelating site with a protecting group (benzyl ring marked "6") so another region of the molecule can be modified safely before deprotection.',
          alt: 'Black marker structural diagram of benzyl-protected Maltol drawn on transparent fume hood glass',
          category: 'Molecular Diagrams',
          tags: ['task-2', 'maltol', 'protecting-group', 'chelation', 'diagram', 'cover'],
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
          title: 'Benchtop Molecular Sketch',
          caption:
            'Prof. Alexandra Gaspar sketching an organic chelator structure directly on the green laboratory benchtop while explaining carbon bond geometry and staged synthesis.',
          alt: 'Prof. Alexandra Gaspar drawing a chemical ring structure with a marker on a green lab benchtop',
          category: 'Molecular Diagrams',
          tags: ['alexandra-gaspar', 'task-2', 'chelation', 'diagram', 'ciqup'],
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
          title: 'Solvent Polarity Lineup: Methanol, Ethyl Acetate & n-Hexane',
          caption:
            'Glass reagent bottles on the synthesis bench—Methanol (CH₃OH), Ethyl Acetate, and n-Hexane (C₆H₁₄)—illustrating the polar-to-nonpolar solvent spectrum used in synthesis and TLC separation.',
          alt: 'Labeled glass laboratory bottles for Methanol CH3OH, Ethyl Acetate, and n-Hexane C6H14',
          category: 'Reagents & Solvents',
          tags: ['solvents', 'reagents', 'tlc', 'methanol', 'hexane'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/02-solvents-methanol-hexane-bw.webp' }
          ]
        },
        {
          id: 'log01-03',
          index: '03',
          title: 'Reaction Vial Inspection',
          caption:
            'CIQUP PhD grant fellow inspecting an amber reaction solution with a magnetic stir bar inside a cylindrical glass vial.',
          alt: 'Researcher holding an amber glass reaction vial containing a stir bar up for inspection',
          category: 'Synthesis & Equipment',
          tags: ['synthesis', 'reaction-vial', 'ciqup'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/03-reaction-vial-inspect.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/03-reaction-vial-inspect.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/03-reaction-vial-inspect-bw.webp' }
          ]
        },
        {
          id: 'log01-04',
          index: '04',
          title: 'Gloved Examination of Stirred Mixture',
          caption:
            'Blue-nitrile gloved inspection of the amber solution and PTFE magnetic stir bar during the bench walkthrough.',
          alt: 'Close-up of a blue-gloved hand holding an amber reaction vial with a smiling researcher in soft focus',
          category: 'Synthesis & Equipment',
          tags: ['synthesis', 'reaction-vial', 'lab-safety'],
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
          title: 'Reflux Condenser & Round-Bottom Flask Assembly',
          caption:
            'Coupling a spiral water-cooled reflux condenser onto a round-bottom flask containing a yellow reaction mixture inside the fume hood.',
          alt: 'Blue-gloved hands connecting a glass spiral reflux condenser to a round-bottom flask',
          category: 'Synthesis & Equipment',
          tags: ['synthesis', 'reflux', 'glassware', 'fume-hood'],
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
          title: 'CEM Discover 2.0 Microwave Synthesis Reactor',
          caption:
            'Closed-vessel CEM Discover 2.0 microwave reactor ramping to 100 °C (live readout: 59 °C, 1 PSI / 300 PSI limit, 150 W), accelerating organic chelation synthesis under controlled pressure and temperature.',
          alt: 'Digital screen of CEM Discover 2.0 microwave reactor showing 59 degrees Celsius, 1 PSI, and 150 Watts',
          category: 'Synthesis & Equipment',
          tags: ['microwave-reactor', 'temperature', 'pressure', 'psi', 'task-2'],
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
          title: 'Samuel & Fellow at the Fume Hood',
          caption:
            'Grant fellow Samuel (working on related chelating compounds) and the CIQUP PhD fellow framed behind fume-hood tubing and glassware.',
          alt: 'Two chemistry researchers behind laboratory glassware and tubing in white lab coats',
          category: 'Team & Dialogue',
          tags: ['samuel', 'ciqup', 'fume-hood', 'team'],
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
          title: 'Dialogue Across the Laboratory Bench',
          caption:
            'CIQUP PhD grant fellow explaining reaction conditions—time, pH, solvent choice, and temperature limits—during the induction session.',
          alt: 'PhD grant fellow in white lab coat speaking across the lab bench framed by glassware',
          category: 'Team & Dialogue',
          tags: ['ciqup', 'team', 'induction'],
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
          title: 'Liquid-Liquid Extraction in Separatory Funnel',
          caption:
            'Samuel pouring an amber reaction mixture from an Erlenmeyer flask into a glass separatory funnel steadied by Prof. Alexandra Gaspar to isolate target phases.',
          alt: 'Samuel pouring amber solution into a separatory funnel held by Alexandra Gaspar',
          category: 'Synthesis & Equipment',
          tags: ['liquid-extraction', 'separatory-funnel', 'samuel', 'alexandra-gaspar'],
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
          title: 'Visual Check of Round-Bottom Flask',
          caption:
            'Inspecting reaction clarity and color change in a round-bottom flask held against the ambient lab light.',
          alt: 'Researcher looking up at a round-bottom flask containing an amber-orange solution',
          category: 'Synthesis & Equipment',
          tags: ['synthesis', 'glassware', 'inspection'],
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
          title: 'i2ADS Team Induction at the Synthesis Bench',
          caption:
            'Cross-disciplinary exchange at the bench: CIQUP PhD fellow, Tiago Pinho (i2ADS), Prof. Alexandra Gaspar, and Pedro Amado (foreground right) discussing extraction steps.',
          alt: 'CIQUP researchers and i2ADS design researchers gathered around a separatory funnel at the lab bench',
          category: 'Team & Dialogue',
          tags: ['i2ads', 'ciqup', 'tiago-pinho', 'alexandra-gaspar', 'pedro-amado', 'induction'],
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
          title: 'Solvent & Reaction Walkthrough with i2ADS',
          caption:
            'Prof. Alexandra Gaspar walking Tiago Pinho, Camila Mangueira, and Pedro Amado through solvent roles and synthesis controls.',
          alt: 'Tiago Pinho, Camila Mangueira, Alexandra Gaspar, and Pedro Amado discussing reagent bottles on the bench',
          category: 'Team & Dialogue',
          tags: ['i2ads', 'camila-mangueira', 'tiago-pinho', 'alexandra-gaspar', 'pedro-amado'],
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
          title: 'Amber Reagent Bottles: Metanol, CH₂Cl₂ & DMF',
          caption:
            'Amber bottles for analytical-grade Metanol, dichloromethane (CH₂Cl₂), and DMF bearing hazard pictograms—visualizing why Task 2 prioritizes greener, biocompatible chelation processes.',
          alt: 'Close-up of amber glass reagent bottles labeled Metanol pro analysis, CH2Cl2, and DMF with hazard symbols',
          category: 'Reagents & Solvents',
          tags: ['reagents', 'solvents', 'methanol', 'sustainability', 'hazard'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/13-amber-reagents-metanol-dmf-bw.webp' }
          ]
        },
        {
          id: 'log01-14',
          index: '14',
          title: 'FCUP Chemistry Corridor (Color, Monochrome & Inverted Studies)',
          caption:
            'Architectural symmetry of the FCUP Chemistry Department corridor housing CIQUP’s organic synthesis labs, accompanied by monochrome and inverted-luminance perceptual studies.',
          alt: 'Symmetrical perspective down the tiled corridor of the FCUP Chemistry Department',
          category: 'Architecture & Space',
          tags: ['fcup', 'ciqup', 'architecture', 'monochrome', 'inverted'],
          src: './assets/gallery/2026-12-10-ciqup-lab-visit/14-fcup-chemistry-corridor.webp',
          width: 1620,
          height: 1080,
          variants: [
            { label: 'Color', src: './assets/gallery/2026-12-10-ciqup-lab-visit/14-fcup-chemistry-corridor.webp' },
            { label: 'Monochrome', src: './assets/gallery/2026-12-10-ciqup-lab-visit/14-fcup-chemistry-corridor-bw.webp' },
            { label: 'Monochrome (Inverted)', src: './assets/gallery/2026-12-10-ciqup-lab-visit/14-fcup-chemistry-corridor-bw-inverted.webp' }
          ]
        }
      ]
    }
  ]
};
