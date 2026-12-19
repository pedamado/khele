
# Khēlē (`khele`)

**Socio-Chemical Variable Typography, Experimental Letterform Trials & AI-Expanded Design Research for iChem4M**

<img width="1920" height="1080" alt="cover" src="https://github.com/user-attachments/assets/5607d756-b167-4c72-ac8a-97145af724aa" />

> **Repository:** [`github.com/pedamado/khele`](https://github.com/pedamado/khele) · **Lead Author:** Pedro Amado ([FBAUP](https://www.up.pt/fbaup/) / [i2ADS](https://i2ads.up.pt/))  
> **Live GitHub Pages Hub:** [https://pedamado.github.io/khele/](https://pedamado.github.io/khele/) *(deployed from `main` `/ (root)`)*  
> **Phase 01 Concepts (C01–C06):** [https://pedamado.github.io/khele/#concepts](https://pedamado.github.io/khele/#concepts) *(2-Period Periodic Concept Map + 6 dedicated internal concept pages across 20 sub-variants & articulations, incl. `C01.c` Digital Twin & `C06` `calt` Citizen-Science Foundry)*  
> **SoTA Catalog (520) &amp; Pinboard:** [SoTA Catalog](https://pedamado.github.io/khele/sota/sota-catalog.html) · [Spatial Concept Pinboard (C01–C06)](https://pedamado.github.io/khele/sota/concept-board.html)  
> **Process Log & Gallery:** [https://pedamado.github.io/khele/gallery.html](https://pedamado.github.io/khele/gallery.html) *(chronological, searchable visual archive)*  
> **Project Context:** **iChem4M** — *Inovação em Química para Matérias-Primas Críticas* (`NORTE2030-FEDER-02706400`)

**Suggested GitHub "About" Description:**  
`Khēlē (khele): socio-chemical OpenType 1.9 variable typography, experimental letterform trials, and AI-expanded FontLab/Python design research translating Rare Earth chelation into public communication tools for iChem4M (NORTE2030).`

**Suggested GitHub Topics:**  
`typography` · `variable-fonts` · `opentype` · `fontlab` · `python` · `ai-assisted-design` · `data-visualization` · `rare-earth-elements` · `ichem4m` · `i2ads`

---

## 1. Overview & Authorship

**Khēlē** (from the ancient Greek *χηλή* / *khēlē*, "claw" or "pincer"—the etymological root of *chelation*) is an experimental typographic research and development project initiated and maintained by **Pedro Amado** (Professor & Researcher in Digital Design, Typography, and Interaction Design at **FBAUP / i2ADS**, University of Porto).

While this repository documents Pedro Amado's individual design-research track, it is conducted **within the multidisciplinary i2ADS team** and embedded inside **iChem4M** (*Inovação em Química para Matérias-Primas Críticas*, `NORTE2030-FEDER-02706400`, `01 April 2025 – 31 March 2028`), a 7-unit University of Porto consortium led by **CIQUP** (Prof. Luís Belchior Santos).

### The i2ADS Contribution & Task Crossover

- **i2ADS in iChem4M (15% consortium partner):** Leads the artistic, visual-communication, and participatory design dimensions of **Activity 5 (*Educação, Divulgação e Envolvimento Social*, led by Prof. Carla Morais, CIQUP)**, delivering **Task 5.3** interactive data visualization tools, **Task 5.4** *S+T+ARTS*-inspired co-creation residencies, *Live Creative Labs on Critical Matters*, citizen-science workshops, and the final exhibition/publication.
- **Pedro Amado's Specific Crossover (`A#2 ↔ A#5.3 / A#5.4`):**
  - **Scientific Immersion — Activity 2 (*Desenvolvimento de novas plataformas quelantes de terras raras*, led by Prof. Alexandra Gaspar & Jorge Garrido, CIQUP):** Accompanying the organic chemistry bench workflow—synthesizing biocompatible, **reversible** carbon-hydrogen chelating ligands designed to capture lanthanides (*lantanídeos*) cleanly through staged protection/deprotection, exact stoichiometry (moles), microwave synthesis, model-metal screening (`Fe`, `Cu` → `Eu` Europium proof of concept), and Thin-Layer Chromatography (TLC / UV / $\text{FeCl}_3$ phenol screening).
  - **Visual & Interactive Translation — Activity 5.3 (*Desenvolvimento de ferramentas de visualização de dados*, CETAPS, CIQUP, i2ADS: Rodrigo Carvalho, Pedro Amado, Pedro Cardoso)** and **Activity 5.4 (*Ciência Cidadã*, with Camila Mangueira, `JL`, Tiago Pinho, Paulo Almeida, plus Luís Nunes in the i2ADS team):** Translating Task 2's chemical logic into a digital variable typeface, interactive data-visualization tools, infographics, and tactile citizen-science kits.

---

## 2. Dual Research & Development Aims

### A. Experimental Artifact Pipeline (*Trials → Proofs of Concept → Deliverable*)
Mirroring the staged methodology of chemical chelation research—**trials first, then proofs of concept, then validated applications**—`Khēlē` evolves through conceptual letterform drawings and behavioral experiments before coalescing into a production communication artifact:

1. **Conceptual Drawings & Staged Trials (`v0.1-Fe` → `v0.2-Cu` → `v1.0-Eu`):**
   - Modular glyph primitives ("atoms", "ions", and "chelating claws") governed by carbon-like valence connectors (single `C–C`, double `C=C` tighter/stronger with fewer external hooks, triple `C≡C`).
   - **Constrained / Scarce Writing:** JavaScript and OpenType contextual substitution tables (`GSUB` `calt`/`liga`) that restrict available characters, enforce stoichiometric letter budgets, or mutate glyphs reversibly—evoking scarce access to Critical Raw Materials and multi-stage synthesis.
   - **Process-Mimesis Variable Axes & `COLR` Layers:** OpenType 1.9 axes simulating extraction/elution (`EXTR`), chelation/binding (`CHEL`), and biocompatibility/sustainability (`SUST`), alongside TLC-inspired capillary and UV-reveal (`FeCl₃` / `Eu` luminescence) color states.
2. **Interoperable Communication Deliverable:**
   - A functional **OpenType 1.9 Variable & Color Typeface** designed to interoperate seamlessly with human writers, editorial reports, iChem4M infographics, the project website, an interactive `p5.js`/web visualization tool, a physical laser-cut/3D-printed/stencil *Type Game*, and a **Research Catalogue** visual exposition—raising public awareness of why cleaner, less impactful Rare Earth chelation matters for the energy transition.

### B. Research in Design: AI-Expanded & Scripted Typography
Alongside the public communication artifact, `Khēlē` investigates **new methods for AI-assisted and AI-expanded design development**:
- **Human-in-the-Pilot-Seat AI:** Informed by [Microsoft Design (*The Art of Playing a Supporting Role*)](https://microsoft.design/articles/the-art-of-playing-a-supporting-role/), exploring AI as a collaborative "sidekick" that augments design exploration while keeping typographic judgment and authorship firmly with the designer.
- **Advanced Scripting (`FontLab` + `Python`):** Combining AI-assisted ideation with **FontLab / Python scripting** to procedurally generate, recombine, and test componentized/modular glyph systems, OpenType feature tables, and parameterized reaction trials.

---

## 3. Repository Structure & GitHub Pages Deployment

```text
khele/
├── index.html          # Public Hub (Dieter Rams / Periodic-Table minimalist layout + C01–C06 Periodic Map)
├── styles.css          # Modernist stylesheet (IBM Plex Sans Variable, off-white/carbon/orange)
├── main.js             # Interactive Periodic REE Strip & Socio-Chemical Trial Console
├── concepts/           # Phase 01 Ideation: 6 dedicated concept pages (C01–C06) + variants, precedents & placeholders
│   ├── c01.html        # C01 · Living Word-Molecules (Group IVA · Covalent Kinetics + C01.c AlphaBot/7-Seg Digital Twin)
│   ├── c02.html        # C02 · Element-Synthesis Stencil Foundry (Group VIA · Atom Economy)
│   ├── c03.html        # C03 · Molecular Loom / Life-Chelate (Group VIIA · Reactive Media)
│   ├── c04.html        # C04 · Depleting Fount / Re-Printed Matter (d-Block · Scarcity × Karel Martens)
│   ├── c05.html        # C05 · CPK Chroma-Block / 3D Kit (f-Block · CPK × 1→30→80 Citizen Science)
│   ├── c06.html        # C06 · Recombinable calt Typeface & "Trojan Horse" Foundry (Group IIIA · BBr₃ / calt Compiler)
│   ├── concepts.css    # Shared concept-page layout, periodic pager, moodboard & sketch placeholder styles
│   ├── moodboards-data.js  # Baked SoTA moodboard JSON bridge (C01–C06, populated from concept-board.html exports)
│   └── concept-page.js # Renders baked per-concept moodboards or structured awaiting-curation placeholders
├── sota/               # Published 520-entry Visual State of the Art & Spatial Concept Pinboard
│   ├── sota-catalog.html   # Searchable, filterable (C01–C06) visual & table catalog
│   ├── concept-board.html  # Interactive per-concept (C01–C06) moodboard with scales, doodles & strings
│   ├── sota-catalog.csv    # Master open CSV export
│   └── sota-catalog-thumbs/ # 520 offline WebP specimen thumbnails
├── gallery.html        # Chronological Process Log & Searchable Visual Gallery
├── gallery.css         # Gallery grid, filter bar & accessible lightbox styles
├── gallery-data.js     # Chronological gallery entries (LOG-01 CIQUP Lab Visit, 23 WebPs)
├── gallery.js          # Search, category/tag/edition filtering, sorting & lightbox controller
├── README.md           # Repository documentation & project charter
├── LICENSE             # CC BY-SA 4.0 International legal text (all non-font materials)
├── .gitignore          # Excludes macOS clutter, office locks, node/python build caches
├── fonts/              # Compiled public OpenType 1.9 variable fonts, specimens & SIL OFL 1.1 (OFL.txt)
├── docs/               # Synthesized findings, Two-Layer Contextual SoTA protocol + 6 verified dossiers (`contextual-dossiers/c01..c06`) & guiões
├── site/               # Standalone interactive prototypes (e.g., p5.js font-export & Task 5.3 apps)
├── assets/             # Public diagrams, WebP process gallery & laser/3D/stencil templates
│   └── gallery/        # Chronological optimized WebP archives (<= 1920x1080)
└── vendor/             # Locally vendorized webfonts & third-party JS/CSS libraries (zero external CDNs)
```

### Zero-CDN Vendorization Policy
Every webfont and third-party library used in the public hub and web prototypes is **vendorized locally** under [`vendor/`](vendor/README.md) with its exact version and open-source license file—guaranteeing offline reliability and legal redistribution on GitHub:
- **Hub UI Typeface:** **IBM Plex Sans Variable** (`@ibm/plex-sans-variable@1.0.0`, `wght: 100–700`, `wdth: 75%–100%`) licensed under **SIL Open Font License 1.1** (chosen over proprietary ITF FFL fonts so font binaries can be legally bundled and redistributed in a public repository).
- **Zero External JS Libraries:** The hub uses pure dependency-free vanilla JavaScript (`main.js`). Any future libraries (`p5.js`, `opentype.js`, etc.) will be vendorized under `vendor/` before publishing.

### Publishing with GitHub Pages
Because `index.html`, `styles.css`, and `main.js` live directly at the repository root with zero build dependencies:
1. Push the contents of `public/` to [github.com/pedamado/khele](https://github.com/pedamado/khele).
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**, choose **`main`** and **`/ (root)`**, then save.
4. Your hub is live at [https://pedamado.github.io/khele/](https://pedamado.github.io/khele/).

---

## 4. Roadmap & Key Milestones (`2025 – 2028`)

| Milestone / Window | Scope |
| :--- | :--- |
| **Oct – Dec 2026 *(Current)*** | CIQUP lab accompaniment (`A#2`), Phase 01 concept synthesis (`C01`–`C06`, incl. `C01.c` Digital Twin & `C06` `calt` Foundry), 520-entry SoTA + technical feasibility audit, and parallel PoC Tracks 1 (`fontTools` `calt` build) & 2 (7-segment/coaxial G-code simulator) |
| **Oct 2026 – Jun 2027** | Data verification & treatment (`A#1.4`, `A#2`, `A#5.2`) feeding data-driven typographic behaviors |
| **30 March 2027 *(M24)*** | **Task 5.3 Milestone & iChem4M Critical Materials Symposium:** 1-day symposium led by PI Prof. Luís Belchior Santos; FBAUP/i2ADS status update (*ponto de situação*), visualizations, or barebones proof-of-concept demo alongside Task 5.3 online data-visualization tools |
| **19 – 26 May 2027** | **Unfolding Technical Objects (2nd Ed. — FBAUP):** iChem4M exhibition & seminar on the language and materiality of technical objects and associated processes ([1st ed.](https://www.up.pt/philme/uto/)) + student poster call promoted with **MDGPE** |
| **Apr – Oct 2027** | *Live Creative Labs on Critical Matters* (`Apr–Jul 2027`), Summer Residency & Citizen Science Workshops (`Jun–Oct 2027`) |
| **Aug 2027 – Feb 2028** | **2 Peer-Reviewed Open Access Articles (`RCR08`):** **(1) Processes** (*Expanded Design with AI, Radical Automation & Design by Prototyping*); **(2) Applied Science Communication** (*Deliverable Results in Activation Events & Workshops with Children*) |
| **Jan 2028** | *iChem4M Day* — consortium-wide open R&D showcase |
| **31 March 2028 *(M36)*** | **Final Milestone:** Physical & Research Catalogue exhibition + final artistic research publication |

---

## 5. Team, Principles & Acknowledgements

- **Author & Artifact Lead:** Pedro Amado (`FBAUP` / `i2ADS` — strictly author of `C01`–`C03`, with `C01` adhering to the initial `08 Jan 2026` proposal *Rare Elements Variable Type – A Tipografia como Reação Sócio-Química*)
- **i2ADS Team (WP5) & Concept Co-Developers:** Pedro Amado (`PA`), Pedro Cardoso (`PC`), Rodrigo Carvalho (`RC`), Camila Mangueira (`CM` — proposer of `C05`, co-developer of `C04`), Tiago Pinho (`TP`), Paulo Almeida (`PAlm`), Luís Nunes (`LPN`), `JL`, and external collaborator **Fabrício Fava** (proposer of `C04`, co-developer of `C05`; expected to join the i2ADS team officially)
- **AI Assistance & Provenance:** All Phase 01 concepts (`C01`–`C05`), documentation, and interactive tools are developed with **Antigravity (Gemini 4 Neon)** AI assistance, preserving explicit creation/update dates and human/agent attribution (`Last updated: 17 Dec 2026`).
- **Activity 2 Chemistry Collaborators (`CIQUP` / `FCUP`):** Prof. Alexandra Gaspar (Lead), Jorge Garrido, PhD grant fellow, and fellow Samuel
- **Activity 5 Lead & Consortium Partners:** Prof. Carla Morais (`CIQUP` / `FCUP`, A#5 Lead), Manuel Monte (`FCUP`), Luciano Moreira (`CETAPS` / `FLUP`), plus `IFIMUP`, `ICT`, `CEFT`, and `CONSTRUCT` — **Universidade do Porto**
- **FAIR & Open Access:** All public documentation and research outputs follow **FAIR** (*Findable, Accessible, Interoperable, Reusable*) and Open Access principles.

### Licensing
- **Fonts (`fonts/`, `vendor/fonts/`):** [SIL Open Font License 1.1 (`OFL-1.1`)](fonts/OFL.txt) — covers all **Khēlē** typeface builds (`fonts/OFL.txt`, Reserved Font Names `"Khēlē"` / `"Khele"`) and the vendorized **IBM Plex Sans Variable** UI font ([`vendor/fonts/ibm-plex-sans/OFL.txt`](vendor/fonts/ibm-plex-sans/OFL.txt)).
- **All Other Materials (`index.html`, `styles.css`, `main.js`, `README.md`, `docs/`, `site/`, `assets/`):** [Creative Commons Attribution-ShareAlike 4.0 International (`CC BY-SA 4.0`)](LICENSE).

### Funding Acknowledgement
Developed within **iChem4M — Inovação em Química para Matérias-Primas Críticas** (`NORTE2030-FEDER-02706400`), co-financed by the European Union (**FEDER**) through **Programa Regional do Norte (NORTE 2030)** / **Portugal 2030**.
