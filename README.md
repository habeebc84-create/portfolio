# C. Habeeb — AI & ML Developer Portfolio

React and Vite portfolio using Manrope, Space Grotesk and Bodoni Moda. Choose Eclipse, Aurora or Starlight on the cover. The entrance leads into an interactive galaxy that pauses off screen. A single canvas texture rotates in perspective using CSS. Visitors can pause it manually. Reduced motion skips the transition and starts the galaxy paused.

Filter the project gallery and open project details for source and demo links. Skills are grouped by category. The [certificate gallery](https://portfolio-ochre-nu-22.vercel.app/#certificates) shows public certificates from [Habeeb’s Unstop profile](https://unstop.com/u/habeec96039).

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Browser tests
Run `npx playwright install chromium` once and `npm test` to check click, keyboard, touch, reduced motion, shared links, short screens, menu dismissal, browser history and certificate previews against the production build. Set `CHROMIUM_PATH` to use an existing Chromium executable. Set `PORTFOLIO_URL` to test a deployed site.

## Deploy
Import this repo on Vercel with the Vite preset, or publish with GitHub Pages from the `dist` output after `npm run build`.

## Portfolio sources
- [x] LinkedIn URL: https://www.linkedin.com/in/habeeb-c-727a34385/
- [x] Profile links: GitHub (habeebc84-create), portfolio repo, tripplanner repo, Unstop (habeec96039), Instagram (@c_habeeb_12), LinkedIn
- [x] Professional email: habeeb.c84@gmail.com
- [x] Project source links, fetched and verified on 2026-10-27 — Karnataka Yatra AI → tripplanner, HSN Cement & Steel → 2027, CodeSentinel AI → ai-powerd-check (live: https://ai-powerd-check.vercel.app), ReturnRoute → return-route, Swagath → swagath

## Certificates

The gallery lists 30 Unstop records. Each entry in `src/unstop.json` uses the issuer's certificate ID for the public preview link and its matching screenshot in `public/certificates/`. Multiple rounds of one event can have distinct certificates. The Sangyan entry follows the participation wording on the team certificate itself.

The three separately listed courses in `src/App.jsx` have no public certificate links yet. The displayed total combines both lists.

## Photography

The entrance and project cards use illustrative [Unsplash photographs](https://unsplash.com/license).

- [code](https://images.unsplash.com/photo-1555066931-4365d14bab8c)
- [food](https://images.unsplash.com/photo-1585937421612-70a008356fbe)
- [weather](https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28)
- [network](https://images.unsplash.com/photo-1558494949-ef010cbdcc31)
- [face](https://images.unsplash.com/photo-1500648767791-00dcc994a43e)
- [invoice](https://images.unsplash.com/photo-1554224155-6726b3ff858f)
- [ride](https://images.unsplash.com/photo-1449965408869-eaa3f722e40d)
- [mountains](https://images.unsplash.com/photo-1519681393784-d120267933ba)
- [plans](https://images.unsplash.com/photo-1488646953014-85cb44e25828)
- [build](https://images.unsplash.com/photo-1504307651254-35680f356dfd)
