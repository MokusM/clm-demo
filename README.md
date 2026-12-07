# Loremex — CLM presentation demo

A nine-slide CLM (closed loop marketing) presentation for iPad, built as a portfolio demo. Product **Loremex®** and company **IPSUM** are fictional. All texts are English copy written for the demo; the studies, numbers and references are made up. The slide composition follows a real 2020 iPad presentation layout. Its brand, photos and 3D icons are not used: all imagery in the demo was generated anew.

Live demo: https://mokusm.github.io/clm-demo/

## Stack

- Vite 8, Vue 3.5 (`<script setup>`), plain JavaScript
- GSAP for slide intros, pop-ups and charts
- @vueuse/core for swipe, keys and fullscreen
- SCSS with shared variables injected into every component
- Figtree (SIL Open Font License) from @fontsource-variable, bundled with the build so it works offline
- ESLint + Prettier

## Slides

| #   | Slide    | What it shows                                     |
| --- | -------- | ------------------------------------------------- |
| 0   | Start    | question with answer choices over mist and lilies |
| 1   | Stats    | numbers with count-up, ripples and a pop-up       |
| 2   | Cards    | organ cards over deep water                       |
| 3   | Scheme   | scheme with a chart pop-up                        |
| 4   | Criteria | four criteria cards and a code pop-up             |
| 5   | Benefits | product card with effects and checks              |
| 6   | Study    | column chart with a two-state toggle              |
| 7   | Results  | effects card and a chart pop-up                   |
| 8   | Dosage   | CSS 3D pack and six effects                       |

`?slide=N` opens a slide directly. Swipe, arrow keys or PageUp/PageDown move between slides; the side menu has the slide list, references and instructions.

The stage is a fixed 2048×1536 canvas scaled to fit the screen, so sizes in the code match the design in pixels.

## Commands

```bash
npm install
npm run dev        # http://localhost:5191
npm run build      # dist/
npm run build:veeva  # dist-veeva/, Veeva CLM packages
npm run preview
npm run lint
npm run format
```

Node 22 or newer.

## Images

Source images are PNG files in `reference/generated/` (git-ignored). `scripts/build-images.mjs` trims transparent margins, crops and converts them to WebP in `src/assets/img/` (needs `ffmpeg` in PATH):

```bash
node scripts/build-images.mjs          # images that are missing
node scripts/build-images.mjs --force  # all images
node scripts/build-images.mjs lotus    # one image by name
```

The layout cache used to measure the slides is made by `npm run figma:cache -- <fileKey> <nodeId>` with `FIGMA_TOKEN` set in the environment. It saves the node tree, screen renders and layer renders into `reference/figma/`, which is git-ignored. Run it once and work from the files afterwards, so the Figma API limits are not spent on every change.

## Veeva CLM packages

`npm run build:veeva` builds the same app as Veeva CRM CLM content in `dist-veeva/zip/`:

- one key message per slide: `loremex_start.zip` … `loremex_dosage.zip`, each with `index.html` and a 200×150 `thumb.png` at the zip root
- `loremex_shared.zip`, a shared resource with the script, styles, fonts and images; slides load them from `./shared/`
- a classic script instead of an ES module, which also loads when a page is opened from the file system
- the slide id is set by a `<meta name="clm-slide">` tag in each `index.html`

In a package the menu, arrows, contents and start choices go to other slides through `veeva:gotoSlide(<key message>.zip)`. The app's own swipe is off there, because Veeva swipes between key messages itself. The first-run warning shows only on the start slide.

Thumbnails live in `veeva-thumbs/` as `<slide id>.png`: screenshots of each slide at 2048×1536 scaled to 200×150. Update them when a slide changes.

In Veeva the zip names become the key message media file names. Mark `loremex_shared` as a shared resource and link it to every slide.

## What changed from vue-presa-start

This project started from an older Vue CLI template. It was rewritten:

- Vue CLI, webpack and Babel replaced by Vite
- jQuery removed; DOM work goes through Vue refs and GSAP
- slides, pop-ups and panels split into small components with props
- slide intros run in `gsap.context` and are reverted on leave
- `prefers-reduced-motion` shows the final state without animation
- texts and slide data moved to `src/constants`
