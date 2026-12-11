# Předání webu Správným směrem

Tento dokument popisuje, co se předává, jak web přesunout do nového GitHub repozitáře,
jak ho tam zprovoznit a co zůstává otevřené. Stálé instrukce pro Clauda jsou v `CLAUDE.md`,
obecný popis v `README.md`.

## 1. Co se předává

| Položka | Stav |
|---|---|
| Statická kopie webu <https://spravnymsmerem.czechdesign.cz/> | 27 stránek, ~450 souborů, ~89 MB, vše v `docs/` |
| Hosting | GitHub Pages, větev `main`, složka `/docs` (bez Actions workflow) |
| Současná adresa | <https://corrivati.github.io/spravnym-smerem/> (repo `Corrivati/spravnym-smerem`) |
| Závislosti na Solidpixels | žádné za běhu – fonty, ikony, skripty, animace i obrázky jsou v repu |
| Externí služby ve stránkách | Google Tag Manager, vložená videa (YouTube, SlidesLive), Sentry (z originálu) |
| Nástroje | `tools/mirror.py` (stažení z originálu), `tools/qa/` (srovnávací testy) |

**Ověřeno testem (26. 11. 2026):** 27 stránek × 4 zařízení (iPhone 13, iPad Mini,
1366 px, 1920 px) – 105/108 kombinací pixelově shodných s originálem, zbylé 3 jen
snímek videa/časování. Žádné rozbité obrázky ani chybějící soubory. Lottie animace,
video, slider, kotvy, mobilní menu a lightbox fungují stejně jako na originálu.

## 2. Přesun do nového repozitáře

Vyber jednu variantu. Ve všech případech funguje web v novém repu beze změn kódu,
protože všechny odkazy jsou relativní (na názvu repa ani účtu nezáleží).

### Varianta A – převod vlastnictví na GitHubu (nejjednodušší, zachová vše)

1. `Corrivati/spravnym-smerem` → **Settings → General → Danger Zone → Transfer ownership**.
2. Zadej cílový účet/organizaci (příjemce musí mít oprávnění vytvářet repozitáře).
3. Staré URL repa GitHub automaticky přesměruje, adresa webu se ale změní na
   `https://<novy-ucet>.github.io/spravnym-smerem/` (stará přestane fungovat).
4. Pokračuj krokem 3 (zkontrolovat nastavení Pages).

### Varianta B – zkopírovat do nového prázdného repa (původní repo zůstane)

1. Na GitHubu vytvoř **prázdné** repo (bez README, .gitignore a licence).
2. Na počítači s gitem spusť (nahraď `<novy-ucet>/<nove-repo>`):

```bash
git clone --single-branch --branch main https://github.com/Corrivati/spravnym-smerem.git
```

```bash
cd spravnym-smerem
```

```bash
git push https://github.com/<novy-ucet>/<nove-repo>.git main
```

   Tím se přenese větev `main` s celou historií. Pracovní větev `claude/…` není potřeba.
3. Pokračuj krokem 3. Původní repo pak můžeš archivovat
   (Settings → Danger Zone → Archive) a v něm vypnout Pages, ať neexistují dvě kopie webu.

> Nahrání přes webové rozhraní GitHubu („Upload files“) nedoporučuji – web má stovky
> souborů a limit je 100 souborů na jedno nahrání.

### Varianta C – předat Claudovi v nové session

Pokud má Claude Code (claude.ai/code) přístup k oběma repozitářům, stačí mu v nové
session nad novým repem dát úvodní prompt z kapitoly 6 a doplnit:
„Repo zatím prázdné – přenes do něj větev `main` z `Corrivati/spravnym-smerem`.“

## 3. Zprovoznění v novém repu (GitHub Pages)

1. **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **`main`**, složka **`/docs`** → Save
2. Do 1–3 minut běží web na `https://<novy-ucet>.github.io/<nove-repo>/`.
   Průběh je vidět v záložce **Actions** („pages build and deployment“).
3. **Settings → General → Default branch** musí být `main`.

> Proč ne „GitHub Actions“ jako zdroj: v původním účtu vlastní workflow selhával
> ještě před spuštěním (pravděpodobně politika organizace). Nasazení ze složky `/docs`
> žádný workflow nepotřebuje a je spolehlivé. Pokud chceš Actions, workflow je v historii
> (commit `a3371f8`, soubor `.github/workflows/pages.yml`) – stačí ho obnovit a cestu
> `site` změnit na `docs`.

## 4. Vlastní doména (volitelné)

Pokud má web běžet na vlastní doméně, např. přímo na `spravnymsmerem.czechdesign.cz`
místo Solidpixels:

1. **Settings → Pages → Custom domain** → zadej doménu → Save (vytvoří `docs/CNAME`).
2. U správce DNS domény `czechdesign.cz` nastav záznam
   `spravnymsmerem  CNAME  <novy-ucet>.github.io.` (a smaž stávající záznam na Solidpixels).
3. Po ověření zapni **Enforce HTTPS**.
4. **Pozor:** jakmile doména přestane mířit na Solidpixels, nepůjde už spustit
   `tools/mirror.py` ani srovnávací testy proti originálu. Pokud ještě chceš něco
   z originálu stáhnout nebo porovnat, udělej to předem.

## 5. Claude Code v novém repu

- **Instrukce**: `CLAUDE.md` v kořeni repa se načte automaticky v každé session.
- **Prostředí (claude.ai/code → Environments)**: pro běžné úpravy obsahu není potřeba
  nic nastavovat. Pro testy a stahování z originálu povol v síťovém přístupu hosty:
  - `spravnymsmerem.czechdesign.cz` – originál (stahování, srovnání)
  - `<novy-ucet>.github.io` – kontrola nasazeného webu
  - `cdn.solidpixels.com`, `lottie.host`, `unpkg.com`, `fonts.googleapis.com`,
    `fonts.gstatic.com` – jen pro opětovné stažení (`tools/mirror.py`)
- **QA testy** s novou adresou:
  `COPY_URL=https://<novy-ucet>.github.io/<nove-repo> node tools/qa/compare.js`
- Původní prostředí „Správným Směrem“ v účtu předávajícího zůstane jeho; nový správce
  si vytvoří vlastní (Claude ho umí navrhnout sám, stačí o to požádat).

## 6. Úvodní prompt pro Clauda v novém repu

Vlož jako první zprávu v nové session nad novým repem:

```text
Převzal(a) jsem správu webu Správným směrem – statické HTML kopie webu
spravnymsmerem.czechdesign.cz, publikované přes GitHub Pages ze složky docs/ ve větvi main.

1. Přečti si CLAUDE.md a HANDOFF.md a shrň mi v pár bodech, jak je web postavený
   a jaká pravidla platí pro úpravy.
2. Ověř, že web v tomto repu funguje: spusť lokální server nad docs/ a v Playwrightu
   projdi všech 27 stránek na mobilu (390 px) a desktopu (1366 px) – hlásit 404,
   rozbité obrázky, JS chyby a vodorovný scroll.
3. Zjisti adresu nasazeného webu (Settings → Pages, případně se mě zeptej) a pokud
   je dostupná, zkontroluj ji stejně. Doplň ji do README.md místo původní
   corrivati.github.io a nastav ji jako výchozí COPY_URL v tools/qa/compare.js
   a tools/qa/interact.js.
4. Vypiš otevřené body z HANDOFF.md (kapitola 7) a ke každému navrhni řešení,
   nic z nich zatím neprováděj.

Neměň obsah webu a nespouštěj tools/mirror.py, dokud ti neřeknu.
```

## 7. Otevřené body

| # | Bod | Doporučení |
|---|---|---|
| 1 | ✅ *Vyřešeno 11. 12. 2026 – napojeno na FormSubmit (viz CLAUDE.md).* **Formulář nefunguje** (stránka `/formular/` i lightbox „Poslat vlastní fotografie“ v patičce). Odeslání vrátí 405 a uživatel nevidí žádnou hlášku – data se ztratí. | Napojit Formspree/Basin/Getform (formulář se zachová, příspěvky chodí e-mailem; nahrávání souborů bývá v placeném tarifu), nebo nahradit Google Forms, nebo dočasně zobrazit hlášku s e-mailem. Rozhodne vlastník. |
| 2 | Menu na tabletu (~768–1000 px) se zalamuje po slovech („Jak / z / toho / ven“). Vada převzatá z originálu. | Drobná úprava CSS (`white-space: nowrap` u položek menu). |
| 3 | `robots.txt` odkazuje na neexistující `sitemap.xml.gz`; `sitemap.xml` neobsahuje `/videozaznamy-testovani-ve-vr` a URL míří na původní doménu. | Opravit po rozhodnutí o finální doméně. |
| 4 | ✅ *Zmínky o Solidpixels odstraněny 11. 12. 2026 (patička, logo, favicona, Sentry, `/cms`); zbývá rozhodnout o GTM a cookie liště.* Ve stránkách zůstal kód Solidpixels: cookie lišta, GTM, Sentry, konfigurace CMS a patička „Vytvořeno za podpory solidpixels“. | Rozhodnout, co ponechat (měření, cookie lišta kvůli GDPR) a co odstranit. |
| 5 | Původní web na Solidpixels stále běží – dvě kopie stejného obsahu. | Po přepnutí domény (kap. 4) Solidpixels zrušit; do té doby případné změny dělat jen v jednom místě. |
| 6 | `tools/mirror.py` přepíše ruční úpravy v `docs/`. | Po první ruční úpravě obsahu už nespouštět (nebo jen do jiné složky a porovnat). |

## 8. Kontrolní seznam předání

- [ ] Repo přeneseno (varianta A nebo B), větev `main` obsahuje `docs/`, `CLAUDE.md`, `HANDOFF.md`
- [ ] Default branch = `main`
- [ ] Pages: Deploy from a branch → `main` / `/docs`, web se načítá na nové adrese
- [ ] Původní repo archivováno / Pages vypnuto (u varianty B)
- [ ] Nový správce spustil úvodní prompt (kap. 6) a dostal shrnutí bez chyb
- [ ] Rozhodnuto o formuláři (bod 1) a doméně (kap. 4)
