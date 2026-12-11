# QA – srovnání originálu a kopie

Vyžaduje Node.js a Playwright (`npm i playwright && npx playwright install chromium`).

```bash
cd tools/qa
node compare.js            # všechny stránky × mobile/tablet/laptop/desktop
node compare.js mobile     # jen vybraná zařízení (čárkou oddělená)
node interact.js           # Lottie animace, video, slider, kotvy, lightbox, mobilní menu, formulář

# jiná adresa kopie (např. po přesunu repa) nebo originálu:
COPY_URL=https://<účet>.github.io/<repo> node compare.js
ORIG_URL=https://spravnymsmerem.czechdesign.cz COPY_URL=... node interact.js
```

`compare.js` pro každou stránku z `docs/` a každé zařízení porovná originál
(`ORIG_URL`, výchozí spravnymsmerem.czechdesign.cz) a kopii (`COPY_URL`, výchozí
czechdesign.github.io/spravnym-smerem):
výšku stránky, počet a načtení obrázků, chybové požadavky (4xx/5xx), JS chyby,
externí hosty, fonty, texty a odkazy. Uloží celostránkové screenshoty
(`shots/<zařízení>_<orig|copy>_<stránka>.png`) a `results.json` pro porovnání po pixelech.
