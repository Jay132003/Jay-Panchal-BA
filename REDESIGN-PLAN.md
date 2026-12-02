# Redesign plan — "minimal content, big impact" (started Nov 24, 2026)

## The vision

Someone lands on the site and, within three seconds, knows who Jay is, what he does and why it
matters, without reading a paragraph. Everything below the first screen proves that claim once,
and nothing repeats.

Rules for every step:

1. **One idea per box.** If a box needs a hint ("hover…", "swipe…") to make sense, the box is wrong.
2. **Show, don't tell.** Numbers, real work, real photos. No decoration that looks like data.
3. **Say it once.** Email, phone and name each appear in one place.
4. **Motion means something.** It reveals or explains; it never just decorates. 60fps, no layout jumps.
5. **Fast is part of the design.** First screen visible in under a second after the intro, small images, little JS.
6. Standing rules: no click changes one box's height in a 2-box row, hover never dims, no cards inside boxes.
7. **The first screen stays exactly as it is** (Jay's call after step 1): name, Quick facts + About,
   Impact + Connect. Its look, copy and layout aren't redesigned. Only invisible speed work may touch it
   (e.g. the same photo as a smaller file), and that gets called out first.

## How we work

- One step at a time. Before each step a snapshot is saved; after it Jay sees screenshots and
  says **keep** or **revert that**.
- `scripts/checkpoint.sh save <NN-name>` → snapshot (hidden git ref, never touches the branch or commits).
- `scripts/checkpoint.sh revert <NN-name>` → undoes just that step's files.
- `scripts/checkpoint.sh list` / `files <NN-name>` → what's saved and what a step changed.
- `00-baseline` = the site as it was on Nov 24 before any of this.
- Jay commits and pushes himself.

## The to-do list

Impact first (Jay's call), speed after.

| # | Step | What changes | Status |
|---|------|--------------|--------|
| 1 | **First screen: 2–3 options** | Throwaway prototypes of the hero (A Statement, B Portrait, C One sentence) compared against the current one. | done: Jay kept the **current** first screen. Prototypes kept only in checkpoint `01-hero-prototypes` |
| 2 | **Keep the current first screen** | Prototype folder, the dev-only `?variant` hook in HomePage and the intro skip in App removed; both files back to exactly how they were. | done |
| 3 | **Intro: once per visit, shorter** | Gujarati → Hindi → English plays the first time per tab (`sessionStorage`); refreshes go straight in, a new tab plays it again. Page shows at ~1.9s instead of ~5.2s. | done, kept |
| 4 | **Cut the noise, one at a time** | Below the first screen only, each shown on its own, keep/revert each: generated Activity heatmap (Sign-off box) · hint doodles (not the hero's "me" one) · email/phone repeated in the Sign-off box. | 4a Activity squares removed (Sign-off box 439px → 219px tall), kept · 4b the 10 "hover / tap / swipe / click" doodles removed site-wide (6 asides kept), kept · 4c the 4 contact icons removed from the home Sign-off only (Connect has all four; Work/About keep theirs), kept. **Done.** |
| 5 | **Middle of the page** | Experience · Stack · Skills read in one glance; nothing hidden behind hover. | Jay's picks: Skills shows all 17 under their stage (no hover, no hint line); Stack is colour logos + names always; role ↔ tool hover kept as a bonus. Built, kept. **Done.** |
| 6 | **Motion pass** | Below the first screen: one consistent reveal, smooth scroll, reduced-motion respected. | One set of reveal values in `Bento.tsx`; On rotation's label and the Sign-off box now fade up like every other box (they just appeared before); `MotionConfig reducedMotion="user"` so reduced motion = fades only. Smooth anchor scroll was already there. Kept. **Done.** |
| 7 | **Images** | Avatar 1.9 MB PNG → ~50 KB; Gallery box loads small sizes only; About photo 1.8 MB → small. (Today the home page pulls ~5.7 MB of images.) | First-screen photo 1.9 MB PNG → 62 KB WebP (Jay OK'd); About photo 1.9 MB → 72 KB WebP; gallery rebuilt as WebP from the originals (28 MB → 11 MB on disk); Gallery box loads only the photo on show + neighbours until it's moved. **Home images 5.9 MB → 0.7 MB.** Old `Jay_New.png` / `Jay - About.jpg` now unused (→ step 9). Kept. **Done.** |
| 8 | **JavaScript** | 724 KB single bundle → home only; other pages load when opened. Drop unused `cobe`, swap `@tabler/icons` for lucide, load `gsap` only with the intro. | Landing JS **719 KB → 434 KB** (243 → 141 KB gzip). Lazy: other pages (prefetched ~4s after load), intro + gsap, On rotation box + song lists, quote list. Removed `cobe` (unused) and `tailwind-merge` (did nothing here). Tabler kept: 2 KB and it draws the frozen first screen. Kept. **Done.** |
| 9 | **Dead code** | Unused `Preloader.tsx`; ~190 unused CSS classes (old `tl-*` timeline, old `gx-*` design) in globals.css / home.css; fonts nobody uses. | Removed `Preloader.tsx`, 6 unused data lists, 372 dead CSS rules (213 classes) + 9 unused animations, the Lora font. CSS **5,784 → 3,971 lines, 142 → 110 KB**. Verified: none of the removed classes ever appears on any page/state; every page pixel-identical before/after. The 4 unused photos stay (Jay: keep for future use). Kept. **Done.** |
| 10 | **Mobile + dark mode + numbers** | Full pass at phone width and in dark mode; before/after load size and timing. | Audited all 7 pages at 320/375px and in dark mode: no sideways overflow, dark mode clean. Fixed: Gallery's "View all" was cut off on phones (dots now hide ≤480px), "Case studies" label wrapped (note shortens ≤480px), small links get a finger-sized invisible tap area on touch screens. Results below. Kept. **Done.** |

## Notes from the Nov 24 audit

- Build: JS 724 KB (245 KB gzip), CSS 145 KB (28.5 KB gzip), one chunk, every page imported up front.
- Biggest images on first load: `Jay_New.png` 1.9 MB (shown at ~216px), gallery photos 200–670 KB each.
- `public/assets/avatar.png` (1.7 MB) and `Jay-New-Icon.jpg` (2.5 MB) aren't referenced in `src/`.
- Home page today: 11 boxes; email ×3, phone ×2; 15 hint doodles across the site; Activity is a
  generated pattern (Oct 17), not real data.
- `scripts/checkpoint.sh` now orders checkpoints by save time (by name, `01-x` sorted before
  `01-x-before`, so `revert`/`files` could compare against the wrong one).

## Results (measured Dec 2, Nov 24 build vs today's, production builds)

Page visible = the intro has handed over and the page has faded in with the name in place.

| | Before (Nov 24) | After |
|---|---|---|
| Desktop, first visit — page visible | 6.4 s | **3.1 s** |
| Desktop, coming back (refresh) | 6.1 s | **1.2 s** |
| Phone on slow 4G + 4× slower CPU, first visit | 7.9 s | **4.3 s** |
| Phone, coming back | 6.4 s | **1.6 s** |
| Desktop first load, downloaded | 3.2 MB | **0.75 MB** |
| … of which images | 2.8 MB | **0.31 MB** |
| Home images after scrolling to the bottom | 5.9 MB | **0.7 MB** |
| JS the landing needs up front (built) | 724 KB (245 KB gzip) | **434 KB (141 KB gzip)** |
| CSS (built) | 145 KB (28.5 KB gzip) | **110 KB (22 KB gzip)** |
| CSS source | 5,784 lines | **3,971 lines** |
| Gallery page, all 95 photos (retina / phone) | ~18 MB (JPEG) | **6.1 MB** (9.1 MB after step 7; 720px middle size added Dec 2) |

Still open, Jay's call: three small green labels (case-study "Order" chip, "4/5", day-timeline times)
are ~2.7–3:1 contrast in light mode — the "automatic" accent; could be a shade darker. The 10.5px mono
labels are small on phones by design.
