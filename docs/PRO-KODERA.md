# MANEK stavební stroje – podklady pro kodéra

Návrh nového e-shopu manek.cz je postavený jako **klikatelný statický prototyp ve dvou verzích**. Slouží jako předloha pro nakódování do stávajícího e-shopového systému.
Verze se přepínají přepínačem **vlevo dole** (nebo parametrem `?v=1` / `?v=2`).

- **Verze 1 – úprava stávajícího:** zachovává hlavičku, levé menu a řádkový výpis podle kick-offu s klientem (11. 9.) a návrhů z Figmy. Modernizuje detail, megamenu, konfigurátor, košík a chatbota.
- **Verze 2 – nový design:** volný redesign celého obchodu (inspirace dek.cz). Má velké hledání, sortiment v obrazech, filtry, srovnání modelů, lepivý nákupní box a konfigurátor jako hlavní funkci.

**Odkazy**

- **Živý náhled:** https://grafika-imptest.github.io/manek-redesign/
  - Verze 1: https://grafika-imptest.github.io/manek-redesign/?v=1
  - Verze 2: https://grafika-imptest.github.io/manek-redesign/?v=2
- **Zdrojové kódy:** https://github.com/grafika-imptest/manek-redesign
- **Stažení jako ZIP:** https://github.com/grafika-imptest/manek-redesign/archive/refs/heads/main.zip
- **Původní návrhy z Figmy (kolega):** https://www.figma.com/proto/ybauXmDid0u9zQuiqW3xrT/manek.cz

> Stav k 28. 11. 2026 (první verze prototypu).

---

## 1. Stránky

Web je jedna stránka (`dist/index.html`) s hashovým routerem. Obě verze mají stejné adresy.

| Stránka | Adresa | Obsah |
|---|---|---|
| Úvod | `#home` | Verze 1: rychlé menu, konfigurátor, důvěryhodnost, o firmě. Verze 2: hero s hledáním, sortiment, pruh s konfigurátorem, oblíbené stroje, služby, značky, recenze, prodejny. |
| Úvodní banner (jen verze 2) | `#home`, přepínač „Úvodní banner" vlevo dole | **A** – fotka s hledáním a logy autorizovaných partnerů. **B** – carousel akcí podobně jako dek.cz, inspirovaný sekcí „Novinky“ na manek.cz (jejich obrázky na webu nefungují – vrací 404): 5 snímků (kompresory Atlas Copco XAS, akce NORTON Clipper, tištěný magazín, půjčovna s cenou „od“ dopočtenou z ceníku, servis −15 %), záložky s ukazatelem průběhu, šipky, automatické přepínání po 6,5 s, pauza při najetí myší, ovládání šipkami a swipe. Akce jsou ukázkové, obálka magazínu a kompresor jsou vygenerované v Magnificu (`s-magazin`, `s-kompresor`). |
| Hodnocení Heureka (verze 2) | záložka na levém okraji | Úzký pruh s logem „Ověřeno zákazníky", po najetí myší vyjede podrobné hodnocení (Heureka 100 %, Google 92 %). |
| Výpis – šablona A | `#c/vibracni-pechy`, `#c/elektrocentraly-honda` | Řádkový výpis po skupinách se všemi parametry. Verze 2 navíc filtry (skupina, skladem, cena), řazení, přepínání řádky/mřížka a nákup přímo z výpisu. |
| Výpis – šablona B | `#c/kotouce-stolove` | Diamantové kotouče s tabulkou průměrů. Verze 2 má filtr materiálu, přepínač tichého řezu a výběr průměru s živou cenou. |
| Detail produktu | `#p/<id>` (např. `#p/lt5005`) | Galerie, cena bez a s DPH, dostupnost, „Zavolejte mi", parametry, přednosti, popis a recenze. Verze 2 má navíc srovnání modelů a příslušenství. |
| Detail kotouče | `#k/<id>` | Kotouč se všemi průměry. |
| Konfigurátor | pop-up (tlačítko „Konfigurátor" / „Spustit konfigurátor") | Stroj → materiál → průměr (+ tichý řez) → výsledky s doporučením, průběžný souhrn a počet vhodných variant. |
| Košík | `#kosik` + boční panel | Množství, odebrání, souhrn. Verze 2 nabízí příslušenství k pěchu. |
| Objednávka | `#objednavka` | **Jen 2 kroky** (přání z kick-offu): doprava, platba a údaje na jedné stránce. Nákup na firmu, platba na prodejně jen při osobním odběru. |
| Dokončení | `#hotovo` | Poděkování a číslo objednávky. |
| Servis | `#page/servis` | Značky, 6 výhod (15 % sleva, doprava TOPTRANS, technik na místě, prohlídky a elektrorevize, náhradní stroj, originální díly), kontakty servisu, objednávkový formulář. |
| Půjčovna | `#page/pujcovna` | Celý ceník z manek.cz (9 kategorií, 47 položek) s dopočtenými cenami −10 % / −15 %, zálohami, filtrem kategorií a hledáním. **Kalkulačka zápůjčky** (stroj + počet dní → sleva, cena bez/s DPH, záloha), tlačítko „Spočítat“ u každého stroje, podmínky, rezervační formulář předvyplněný z kalkulačky. |
| Půjčovna – varianty (jen verze 2) | přepínač „Půjčovna A/B“ vlevo dole | **A** – ceník s fotkou každého stroje (47 fotek z manek.cz, `assets/pujcovna/`) a kalkulačkou; při najetí na řádek se fotka stroje ukáže nahoře v kalkulačce. Kalkulačka se drží při posouvání a vždy se vejde na obrazovku. **B** – katalog jako dek.cz: karty strojů, filtr kategorií a značek, hledání, řazení; detail `#page/stroj-<id>` s kalendářem (2 měsíce, vyzvednutí a vrácení jen v pracovní dny), výpočtem ceny se slevou, zálohou, volbou dopravy a rezervačním formulářem. Skutečnou obsazenost strojů neznáme, proto ji kalendář neukazuje – termín potvrzuje půjčovna. |
| Použité stroje | `#page/pouzite` | 3 záruky bazaru a aktuální nabídka (odvlhčovač MASTER DH 752). |
| Služby | `#page/sluzby` | 6 služeb s odkazy, financování ESSOX. |
| Odborné články | `#page/clanky` | 12 článků z manek.cz s filtrem témat; „Číst článek“ vede na originál. |
| Kontakt | `#page/kontakt` | Pobočky Olomouc a Brno s telefony po odděleních, provozní doba, IČO/DIČ, navigace, formulář s výběrem tématu. |
| O nás (nová) | `#page/o-nas` | Text o firmě z manek.cz, čísla (33 let, 2 prodejny, 11 značek, Heureka 100 %), foto týmu, galerie prodejny a karty prodejen se **skutečnými fotkami z manek.cz** (`f-*`), služby, loga značek. |
| Detail článku | `#page/clanek-<slug>` | Plný text článku z manek.cz/blog (data `blog.js`): hlavička s obrázkem, datum, čas čtení, obsah článku s kotvami, autor, kontaktní pruh, 3 další články. |
| Chatbot | plovoucí tlačítko vpravo dole | Rychlá témata a předpřipravené odpovědi. Po 6 s jednou zhoupne (výrazný, ale neruší). |

V ukázce jsou připravené jen tři kategorie: **Vibrační pěchy**, **Diamantové kotouče pro stolové pily** a **Jednofázové elektrocentrály Honda**. Ostatní položky menu ukážou hlášku, že v ukázce nejsou.

---

## 2. Technologie a spuštění

- Čisté HTML + CSS + JavaScript, **bez frameworku a bez buildu**. Žádné knihovny, jen písma z Google Fonts (Inter, Barlow Condensed).
- Lokálně: Node ≥ 18

```bash
npm start       # http://127.0.0.1:5380
npm install     # jen pro testy (playwright-core)
npm test        # 30 funkčních testů obou verzí v Edge (PW_CHANNEL=chrome pro Chrome)
```

- Nasazuje se **jen obsah složky `dist/`** na libovolný statický hosting (cesty jsou relativní).
- Náhled na GitHub Pages: `git subtree split --prefix dist -b gh-pages && git push -f origin gh-pages`.

---

## 3. Struktura

```
dist/index.html      kostra, načtení stylů a skriptů (v1.css / v2.css se přepínají atributem disabled)
dist/data.js         DATA – viz kapitola 4
dist/pages.js        obsah podstránek převzatý z manek.cz (kontakty, servis, ceník půjčovny, bazar, služby, články, O nás)
dist/blog.js         plné texty 12 odborných článků z manek.cz/blog (obrázky v assets/clanky/)
dist/pages-ui.js     šablony podstránek pro obě verze + kalkulačka půjčovny (napojí se na VIEWS['1'] a VIEWS['2'])
dist/core.js         společné jádro: router, košík, hledání, konfigurátor, objednávka, chatbot, přepínač verzí
dist/v1.js, v1.css   verze 1 – šablony stránek a vzhled (úprava stávajícího webu)
dist/v2.js, v2.css   verze 2 – šablony stránek a vzhled (nový design)
dist/base.css        společné komponenty (tlačítka, boční košík, konfigurátor, chatbot, formuláře) – barvy přes CSS proměnné verze
dist/assets/m/       fotky produktů a kategorií (WebP, staženo z manek.cz), atmosférické fotky s-* (Magnific, AI)
dist/assets/brand/   logo MANEK, loga značek, ikony menu, Heureka, Google, ESSOX (z manek.cz)
tools/fetch-manek.mjs  stažení a převod obrázků z manek.cz
tools/test.mjs       funkční testy
```

Konfigurátor, boční košík a chatbot mají jedno HTML pro obě verze. Vzhled jim mění CSS proměnné (`--brand`, `--cta`, `--r-card`…) a pár přepisů na konci `v2.css`.

---

## 4. Data (co bude v e-shopu)

Vše je v `dist/data.js` (objekt `MANEK`). Produkty, ceny a parametry jsou **převzaté z manek.cz (listopad 2026)**.

| Část | Obsah | V e-shopu jako |
|---|---|---|
| `products` | stroje: typ, název, foto, cena bez DPH, dostupnost, řádek parametrů do výpisu (`row`), u LT 5005i plné parametry, přednosti, popis a galerie | katalog produktů |
| `blades` | kotouče NORTON Clipper: použití, popis, odrážky, materiály pro konfigurátor (`mat`), tichý řez (`silent`), řádky průměrů (průměr, vrtání, segment, dostupnost, cena) | produkt s variantami |
| `categories` | texty kategorií, přednosti, FAQ, servisní text, šablona (`machines` / `blades`) | kategorie |
| `brands`, `mega` | levé menu podle značek, megamenu Prodej | navigace |
| `configurator` | stroje a materiály konfigurátoru | nastavení konfigurátoru |
| `pages` (pages.js) | podstránky: kontakty a provozní doba, servis, ceník půjčovny k 6. 1. 2025, bazar, služby, články, O nás | CMS stránky / ceník půjčovny |
| `firm` | prodejny, telefony, e-mail, hodnocení Heureka 100 % (80) a Google 92 % (35) | nastavení obchodu |

- Ceny jsou **bez DPH**, s DPH se dopočítává 21 %. U kotoučů je v ceně sleva 10 % (stejně jako na webu).
- U LT 5005i jsou kompletní parametry a galerie. U ostatních produktů prototyp skládá detail z řádku výpisu a textů kategorie.
- Konfigurátor má data jen pro **stolové pily**. Pro ostatní stroje ukáže výzvu k poradě.
- Doprava v objednávce: PPL / TOPTRANS zdarma, osobní odběr Olomouc a Brno. Platby: převod, karta, na prodejně, splátky ESSOX. Poplatky za dobírku apod. neznáme, proto v ukázce nejsou.

---

## 5. Klíčové funkce k zachování

1. **Řádkový výpis se všemi údaji** (kick-off: „NE dlaždice"). Verze 2 nabízí dlaždice jen jako volitelné zobrazení.
2. **Konfigurátor jako pop-up.** Otázky se zobrazují postupně, další krok naskočí sám po kliknutí. Má průběžný souhrn, počet vhodných variant, doporučený kotouč a nákup rovnou z výsledků.
3. **Objednávka ve 2 krocích.** Rozepsané údaje se ukládají, takže změna dopravy nic nesmaže.
4. **Megamenu Prodej s fotkami:** ve verzi 1 na najetí, ve verzi 2 tlačítko „Sortiment" se záložkami.
5. **Recenze Heureka a Google** v patičce i u produktu (kick-off: „trošku sa pochváliť").
6. **Chatbot** výrazný, ale nerušivý.
7. **Přístupnost:** ovládání klávesnicí, viditelný fokus, Esc zavírá konfigurátor a košík, `prefers-reduced-motion` vypíná animace.

---

## 6. Design

| | Verze 1 | Verze 2 |
|---|---|---|
| Písmo | Inter | Barlow Condensed (nadpisy) + Inter |
| Modrá | `#12387a` | `#123a80`, tmavá `#0a1a36` |
| Oranžová (CTA) | `#f6a31a` | `#ff9e0d` |
| Pozadí | šedomodré `#edf1f6`, bílé panely | bílé, sekce `#f3f5f8` |
| Rádiusy | 8–10 px | 14–22 px |
| Logo | původní PNG z manek.cz | textové logo (do ostrého provozu dodat vektor) |

Responzivita: hlavní zlomy 1000 / 900 px a 560 / 520 px.

---

## 7. Obrázky

- Produktové a kategoriové fotky jsou **z manek.cz** (`tools/fetch-manek.mjs`), převedené do WebP.
- Fotky `s-stavba`, `s-rezani`, `s-servis`, `s-prodejna` jsou **vygenerované v Magnificu (AI)** jako atmosférické ilustrace. Do ostrého provozu je doporučujeme nahradit vlastními fotkami z prodejen a servisu.
- **Logo MANEK je jen PNG 201 × 64 px** a na retina displejích je rozmazané. Pro ostrý web potřebujeme vektorové logo (SVG) od klienta.

---

## 8. Otevřené body

- **SEO a podobnost shopů** (bod 5 zadání). Prototyp řeší jen vzhled. Míru odlišení šablon, struktury a obsahu mezi manek.cz a dalšími shopy je potřeba dořešit s Pavlem před implementací.
- **Výběr verze:** klient si vybere verzi 1, nebo 2, případně kombinaci (např. verze 1 s detailem a konfigurátorem z verze 2).
- **Konfigurátor:** chybí data pro ostatní stroje (ruční pily, obkladačky, řezače spár…).
- **Texty recenzí** jsou v ukázce ilustrační. Ostrý web je bude brát z widgetu Heureky a Google.
- Provozní doba Olomouc je převzatá z webu (Po–Pá 7:00–15:30). **U Brna na webu chybí** – doplnit. Poplatky za dopravu a dobírku nejsou v podkladech, je potřeba je doplnit.
- **Vektorové logo MANEK.**
- **Foto týmu** (`s-tym`) je ilustrační z Magnificu (AI, podle skutečné prodejny), na webu je to i napsáno. Do ostré verze dodat skutečnou fotku.
- **Mapa v pruhu doprava** = původní mapa ČR z manek.cz + dokreslené Slovensko podle skutečných hranic (`map-czsk.png`, `map-hover-czsk.png`).
- **Akce v carouselu** jsou ukázkové (inspirované starými novinkami). Skutečné akce a jejich podmínky dodá klient.
- **Odborné články** jsou v ukázce jen jako přehled s perexem, plné texty zůstávají na původním webu.
