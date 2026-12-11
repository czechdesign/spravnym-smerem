# Správným směrem – statická kopie webu

Statická HTML kopie webu <https://spravnymsmerem.czechdesign.cz/> (projekt CZECHDESIGN
o orientačních systémech v nemocnicích), převedená z CMS Solidpixels do čistého HTML,
které se spravuje v tomto repozitáři (např. přes Clauda) a publikuje přes GitHub Pages.

**Živý web:** <https://czechdesign.github.io/spravnym-smerem/> (repo `czechdesign/spravnym-smerem`)

> **Předání do jiného repa:** postup, nastavení a otevřené body jsou v [`HANDOFF.md`](HANDOFF.md).
> Stálé instrukce pro Clauda jsou v [`CLAUDE.md`](CLAUDE.md).

## Struktura

```
docs/                     ← vše, co se publikuje
  index.html              ← úvodní stránka
  galerie/ formular/ v8/ vystava/ videozaznamy-testovani-ve-vr/
  blog/<slug>/index.html  ← články a mediální výstupy
  files/                  ← obrázky, videa, PDF (včetně responzivních variant files/responsive/<šířka>/0/…)
  assets/                 ← CSS a JS šablony (původně generované CMS)
  vendor/                 ← lokální kopie externích závislostí
    template/             ← ikonový font, masky a skripty šablony (původně z CDN CMS)
    lottie/               ← Lottie animace (.json)
    unpkg/                ← přehrávač dotlottie-player
    fonts/                ← písmo Manrope (Google Fonts)
  sitemap.xml, robots.txt
tools/mirror.py           ← skript, kterým kopie vznikla (přepíše docs/!)
tools/qa/                 ← srovnávací testy originálu a kopie (Playwright)
CLAUDE.md                 ← instrukce pro Clauda
HANDOFF.md                ← předávací dokument
```

Všechny odkazy jsou **relativní**, takže web funguje na GitHub Pages
(`https://<účet>.github.io/<repo>/`) i na vlastní doméně.
Čisté URL (`/blog/nazev-clanku`) zůstávají zachované – každá stránka je `…/index.html`.

## Jak upravovat obsah

- Text článku: uprav `docs/blog/<slug>/index.html` (obsah je v bloku `<main>`).
- Nový obrázek: nahraj do `docs/files/` a odkaž relativně (např. `../../files/obrazek.jpg`).
- Nový článek: zkopíruj složku existujícího článku, přejmenuj, uprav obsah, přidej
  odkaz/kartu na úvodní stránku a záznam do `docs/sitemap.xml`.
- Stačí napsat Claudovi, co změnit – úpravy udělá v souborech a pushne je.

Lokální náhled:

```bash
python3 -m http.server -d docs 8000
```

## Publikace (GitHub Pages)

Web se publikuje přímo ze složky `docs/` ve větvi `main`
(**Settings → Pages → Source: Deploy from a branch → `main` / `/docs`**).
Každý push do `main` se během ~1 minuty projeví na webu.

Vlastní doména: **Settings → Pages → Custom domain** (vytvoří soubor `docs/CNAME`)
a u DNS nastav CNAME na `<účet>.github.io` (podrobně v `HANDOFF.md`, kap. 4).

## Co na statickém webu nefunguje

- **Formulář** (`/formular` a lightbox v patičce) – původně ho zpracovával server Solidpixels.
  Na GitHub Pages odeslání vrátí 405 bez hlášky. Je potřeba napojit externí službu
  (Formspree, Basin, Getform) nebo ho nahradit – viz `HANDOFF.md`, kap. 7.
- Měření (Google Tag Manager) zůstává ve stránkách tak, jak bylo na původním webu.

## Nové stažení z původního webu

```bash
python3 tools/mirror.py docs
```

Skript projde `sitemap.xml` i všechny interní odkazy, stáhne soubory a přepíše
URL na relativní. Pozor: přepíše ruční úpravy ve složce `docs/`.
