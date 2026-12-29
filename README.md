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

**Entry landing (v9):** a full-screen editorial cover shows before the site
(top row "C. Habeeb · Portfolio · 2026", giant name rising line-by-line,
one plain line, index of the five projects, big "Enter website →" button).
It shows **once per browser session** (`sessionStorage` key
`habeeb-entered`): refresh/back within the session goes straight in, a new
session shows it again. Direct anchor links (`#projects` etc.) skip it.
The button is usable immediately (animation never blocks), keyboard
focusable, and the page behind is inert + not scrollable until entering;
on Enter the cover slides up, the hero animation plays, focus moves to the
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

Plain numbers, no invented denominators. Note: the resume **PDF** in this
folder still carries the older numbers; `resume.html` is current.
Regenerate the PDF before sharing it.

## Themes ("Editions")

Four print-style editions, switched from the top bar and saved to
`localStorage` key `habeeb-edition` (applied before first paint):
**Ink** (default, warm black + vermillion), **Paper** (light),
**Forest** (deep green + gold), **Oxblood** (dark red-brown + amber).
All colours are CSS variables on `html[data-theme="…"]` — add a theme by
adding one variable block and one button.

## Animation system

- **Entry cover (~1.4 s choreography, once per session):** top rule draws
  in, name lines rise, line/button/index stagger in; Enter slides it up
  (0.7 s) revealing the hero. Button clickable from the first frame.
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
   fonts are base64-embedded in `index.html`. Preview PNGs and `REPORT.md`
   are not pushed. Snapshot pushes cannot delete files — removed assets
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
