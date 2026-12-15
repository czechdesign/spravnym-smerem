# CLAUDE.md – web Správným směrem

Statický web iniciativy **Správným směrem** (CZECHDESIGN, orientační systémy v českých
nemocnicích). Vznikl jako věrná HTML kopie webu <https://spravnymsmerem.czechdesign.cz/>
z CMS Solidpixels. Publikuje se přes **GitHub Pages ze složky `docs/` ve větvi `main`**.
Obsah se spravuje úpravami HTML v tomto repu, typicky na pokyn správce webu přes Clauda.

## Struktura

- `docs/` – vše, co se publikuje (každá stránka je `<cesta>/index.html`)
  - `index.html` – úvodní stránka; `galerie/`, `formular/`, `vystava/`, `v8/`,
    `videozaznamy-testovani-ve-vr/`, `metodika/` (nová, v menu místo Výstavy;
    stránka Výstava zůstává dostupná, jen není v menu)
  - `blog/<slug>/index.html` – články a mediální výstupy (21 ks)
  - `files/` – obrázky, video, PDF; responzivní varianty v `files/responsive/<šířka>/0/<soubor>`
    (šířky 360, 720, 980, 1280, 1920, 2600)
  - `assets/cs/` – CSS a JS šablony vygenerované Solidpixels (neupravovat ručně, pokud to není nutné)
  - `css/site.css` – **vlastní CSS úpravy** (načítá se na všech stránkách za CSS šablony);
    sem patří opravy vzhledu místo úprav v `assets/`. `js/formular.js` – logika formuláře.
  - `vendor/` – lokální kopie závislostí: `template/` (ikonový font, masky, skripty šablony),
    `lottie/` (animace .json), `unpkg/` (přehrávač dotlottie), `fonts/` (Manrope)
  - `sitemap.xml`, `robots.txt`, `.nojekyll`
- `tools/mirror.py` – stáhne web znovu ze Solidpixels a **přepíše `docs/`** (viz pravidla níže)
- `tools/sitemap.xml` – uložená sitemapa originálu (živý web ji nevrací)
- `tools/qa/` – Playwright testy: srovnání originálu a kopie, interaktivní prvky
- `HANDOFF.md` – předávací dokument (stav, otevřené body, nastavení)

## Pravidla pro úpravy

1. **Všechny odkazy jsou relativní** (`../../files/x.jpg`, `../galerie/`). Nikdy nepoužívej
   absolutní cesty od kořene (`/files/...`) ani plnou doménu – web musí fungovat
   v podsložce `https://<účet>.github.io/<repo>/` i na vlastní doméně.
2. Odkazy na stránky končí lomítkem (`../vystava/`), ne `index.html`.
3. HTML je minifikované na málo řádcích – upravuj přesnou náhradou textu
   (Edit / Python `str.replace`), ne `sed` s regulárními výrazy přes celý soubor.
4. **Nový obrázek**: ulož originál do `docs/files/<nazev>.jpg`. Pokud ho vkládáš do bloku,
   který používá `data-srcset` s responzivními variantami, vygeneruj i varianty
   `docs/files/responsive/<šířka>/0/<nazev>.jpg` (Pillow, zachovat poměr stran),
   nebo zjednoduš `<img>` na prosté `src` – obojí funguje.
5. **Nový článek**: zkopíruj složku nejpodobnějšího článku v `docs/blog/`, přejmenuj na
   nový slug (malá písmena, bez diakritiky, pomlčky), uprav `<title>`, meta description,
   `og:*` tagy, nadpis, datum a obsah. Přidej kartu na úvodní stránku (sekce „O nás v médiích“,
   `id="o-nas-v-mediich"`) a záznam do `docs/sitemap.xml`.
6. Neupravuj soubory v `docs/assets/` a `docs/vendor/`, pokud to úkol přímo nevyžaduje.
7. **`tools/mirror.py` nespouštěj** bez výslovného pokynu – přepíše všechny ruční úpravy
   v `docs/`. Má smysl jen dokud běží původní web na Solidpixels.
8. Po každé úpravě ověř lokálně: `python3 -m http.server -d docs 8000` a zkontroluj
   stránku v Playwrightu (žádné 404, žádné rozbité obrázky, mobil 390 px i desktop).
9. Commit zprávy piš česky. Push do `main` = nasazení na web (do ~2 minut).
10. **Každou změnu rovnou merguj do `main` a pushni** (pokyn správkyně webu z 11. 12. 2026,
    platí trvale jako výslovné svolení k pushi do `main`). Postup: commit v pracovní větvi
    session → ověření podle bodu 8 → `git checkout main && git merge --ff-only <větev>`
    (případně `--no-edit`, pokud fast-forward nejde) → `git push origin main` → pushnout
    i pracovní větev. Na sloučení se neptej; neměrguj jen tehdy, když testy z bodu 8 selžou
    nebo když správkyně u konkrétní změny řekne, ať počkáš.

## Známá omezení (stav při předání)

- **Formulář** (`docs/formular/`, na úvodní stránce se otevírá v lightboxu jako iframe) se
  odesílá přes **FormSubmit** (formsubmit.co, bez účtu, zdarma) e-mailem na
  jarmila.rehorkova@czechdesign.cz, fotografie jde jako příloha. Logika je v `docs/js/formular.js`:
  povinná pole Nemocnice + e-mail, fotografie nepovinná (1 obrázek, max. 5 MB), hodnota
  newsletteru Ano/Ne v poli „Odběr novinek“ + událost `formular_odeslan` do `dataLayer`,
  návrat na `formular/?odeslano=1` s poděkováním. Formulář má třídu `no-ajax`, aby ho
  nezpracovával skript šablony. Změna příjemce = změna `action` formuláře; nový příjemce
  musí potvrdit aktivační e-mail od FormSubmit (přijde po prvním odeslání). FormSubmit drží
  odeslané údaje 30 dní, limit souborů 10 MB na odeslání.
- Menu na tabletu (~768–1000 px) se zalamuje po slovech – vada převzatá z originálu.
- `robots.txt` odkazuje na neexistující `sitemap.xml.gz`; `sitemap.xml` neobsahuje
  `/videozaznamy-testovani-ve-vr` a URL v ní míří na původní doménu.
- Zmínky o Solidpixels jsou z webu odstraněné (11. 12. 2026): patička, logo v řadě partnerů,
  favicona „s.“, meta author, Sentry, stránka `/cms`, brand v `CMS_CONFIG`; složka
  `vendor/solidpixels/` je přejmenovaná na `vendor/template/` a JS jmenný prostor
  `window.Solidpixels` na `window.SiteKit`. Nová stránka nebo `tools/mirror.py` je vrátí –
  při kopírování vycházej z existujících stránek v `docs/`.
- Zůstává: cookie lišta a Google Tag Manager (rozhodnutí o měření), zbytek JSON konfigurace
  CMS (`cms_url`, `cdn_url` …) – funkčně nevadí.

## Testy

```bash
cd tools/qa && npm i playwright   # v cloudu Claude Code je Playwright předinstalovaný
COPY_URL=https://<účet>.github.io/<repo> node compare.js   # 28 stránek × 4 zařízení
COPY_URL=https://<účet>.github.io/<repo> node interact.js  # animace, video, slider, menu, lightbox, formulář
```

Výchozí `COPY_URL` je `https://czechdesign.github.io/spravnym-smerem`.
Srovnání s originálem funguje, jen dokud běží `spravnymsmerem.czechdesign.cz` na Solidpixels.
