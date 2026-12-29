# C. Habeeb — Portfolio

Personal portfolio of **C. Habeeb**, B.Tech CSE (AI & ML) student at Saveetha
School of Engineering, SIMATS, Chennai (2nd year, 2025–2029, CGPA 9.4).

- **Live:** https://portfolio-ochre-nu-22.vercel.app/
- **Repo:** `habeebc84-create/portfolio` (branch `main`, Vercel auto-deploys)
- **Contact:** ch4225519@gmail.com ·
  [LinkedIn](https://www.linkedin.com/in/habeeb-c-727a34385/) ·
  [GitHub](https://github.com/habeebc84-create) ·
  [Unstop](https://unstop.com/u/habeec96039)

> Name rule: the site shows **"C. Habeeb" only** — never the expanded first
> name. Jamia Masjid is intentionally not listed. No AWS claims anywhere.

## What it is

A single static page (`index.html`) plus a resume page (`resume.html`).
Editorial, print-style design: Fraunces serif + Archivo sans (self-hosted
woff2 in `fonts/`), solid colours, hairline rules, numbered sections, real
project screenshots (`images/*.webp`). No framework, no build step, no
tracking. Deliberately no aurora/glass/gradient/marquee/cursor effects.

**v11 redesign:** "printed poster on a ruled wall" — architectural grid + paper grain background in all 4 editions, oversized ghost section numerals, panel cards with accent tops, offset solid shadows, inverted proof strip, accent resume band, clip reveals + subtle screenshot parallax. Landing centre panel is solid accent.

**Entry landing (five-panel curtain):** a full-screen editorial cover
shows before the site — five vertical panels (one per live project, numbered
01–05) drop in staggered, an oversized counter ticks 01→05, the name letters
mask-rise one by one, the project index wipes in row by row, and the
"Enter website →" button fills with accent last. On Enter the panels lift
away left-to-right like blinds, revealing the hero.
It shows **once per browser session** (`sessionStorage` key
`habeeb-entered`): refresh/back within the session goes straight in, a new
session shows it again. Direct anchor links (`#projects` etc.) skip it.
The button is usable immediately (animation never blocks), keyboard
focusable, and the page behind is inert + not scrollable until entering;
on Enter the panels lift, the hero animation plays, focus moves to the
main heading, and the mobile dock appears. With JS off the cover never
shows and the site is visible directly; `prefers-reduced-motion` gets the
final state and an instant enter. It respects the saved colour edition.

Sections: hero → proof strip → 01 About → 02 Education → 03 Selected work →
04 Skills → 05 Achievements & certificates → resume band → 06 Contact →
footer. Sticky top bar on desktop; on phones a floating rounded dock at
the bottom (Home / Projects / Education / Contact, 44 px tap targets,
active section highlighted, safe-area aware, hidden on desktop).

## The five live projects

| # | Project | Live link |
|---|---------|-----------|
| 01 | HSN Cement & Steel | https://hsncementandsteel-sigma.vercel.app |
| 02 | Real-Time Object Detection | https://object-detection-system-cyan.vercel.app |
| 03 | FocusEd AI | https://focused-ai.vercel.app/ |
| 04 | Digital Campus Complaint System | https://complaint-cyan.vercel.app |
| 05 | LiveQuiz Arena | https://livequiz-arena-simats.serverpod.space/ |

Exactly five, everywhere copy counts them ("five live projects", proof strip
5). Proof numbers: 125 tests passing (105 FocusEd AI + 20 Campus Complaint),
4,585 in-browser object labels, 2 hackathons submitted Dec 2026.

## Education (as stated by Habeeb, 28 Dec 2026)

- B.Tech CSE (AI & ML), Saveetha School of Engineering, SIMATS, Chennai —
  2025–2029, 2nd year, **CGPA 9.4**
- Intermediate (12th), Narayana Junior College, Nellore — **950**
- SSC (10th), Z P H S Devapatla, Annamayya District — **531**

Plain numbers, no invented denominators. `resume.html` and
`C_Habeeb_Resume.pdf` (regenerated in v10) both carry these numbers.

## Themes ("Editions")

Four print-style editions, switched from the top bar and saved to
`localStorage` key `habeeb-edition` (applied before first paint):
**Ink** (default, warm black + vermillion), **Paper** (light),
**Forest** (deep green + gold), **Oxblood** (dark red-brown + amber).
All colours are CSS variables on `html[data-theme="…"]` — add a theme by
adding one variable block and one button.

## Animation system

- **Entry cover (~1.8 s choreography, once per session):** five numbered
  panels drop in staggered → counter 01→05 → name letters mask-rise →
  index rows wipe in → Enter button accent-wipes last; Enter lifts the
  panels away like blinds (~0.95 s) revealing the hero. Button clickable
  from the first frame.
- **Hero sequence (~1.6 s, once, after entering):** top rule draws in → hero meta fades →
  "C. / Habeeb." lines rise with stagger → lede/actions fade-rise → facts
  rows stagger → hero screenshot clip-path wipe with scale settle → side
  note → scroll cue with a gently growing accent line.
- **Scroll reveals:** `.reveal` elements fade-rise (16 px, 0.65 s,
  easeOutExpo) via IntersectionObserver, staggered 60 ms apart (cap
  240 ms) within each entering batch; the stagger delay is cleared after
  the transition so hover effects are never delayed.
- **Micro-interactions:** nav underline sweeps, project-link underline
  grows on hover/focus, screenshot zoom (1.025) on hover, button lift/press.
- **Safety:** all animation is JS-gated (`html.js`) — content is fully
  visible with JS off; `prefers-reduced-motion` shows the final state with
  no transform/clip; nothing delays first paint (fonts preloaded, hero
  image `fetchpriority="high"`).

## Edit & deploy

1. Edit `index.html` / `resume.html` directly; keep counts, education
   numbers and the name rule consistent everywhere (meta + OG included).
2. Preview locally: `python3 -m http.server` in this folder, check desktop
   and phone widths.
3. **Push only on Habeeb's explicit approval**, to
   `habeebc84-create/portfolio` `main` only; check `list_commits` first
   (another writer has pushed before).
4. Binary handling: the GitHub snapshot push is UTF-8-only, so images are
   pushed as SVG-wrapped WebP/JPEG (exact bytes inside) and the two woff2
   fonts are base64-embedded in `index.html`. Preview PNGs/GIF and
   `REPORT.md` are not pushed. **`images/og.jpg` must land at exactly that
   path** — in v9 the live `og:image` URL returned 404 because the file was
   not in the deployed output. Snapshot pushes cannot delete files — removed assets
   may remain in the repo unreferenced.
5. Vercel auto-deploys `main`; verify the live URL after deploy.

## Verification checklist

- [ ] Desktop 1440 + mobile 390 screenshots (hero, projects, lower section)
- [ ] Console errors 0, horizontal overflow 0 px both widths
- [ ] Exactly 5 project articles; all 5 live links return 200
- [ ] Grep clean: expanded first name, Jamia, AWS, 949, 8.27, "six"
- [ ] Education numbers present: 531 / 950 / CGPA 9.4
- [ ] Theme switch works and persists across reload
- [ ] Reduced-motion: final state, no transform/clip
- [ ] JS off: all content visible
- [ ] Anchors clear the sticky header; phone bottom bar does not cover footer
- [ ] Entry cover: shows first visit, Enter works (click + keyboard),
      session refresh skips, `#projects` anchor skips, dock hidden until
      entered, JS-off shows site directly, reduced-motion instant enter
