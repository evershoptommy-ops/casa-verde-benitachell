# Casa Verde — Benitachell, Costa Blanca

Vakantiewoning-website voor Casa Verde, een duplex-appartement in Benitachell (Costa Blanca, Spanje). Het ontwerp komt uit een Claude Design-export; deze repo maakt daar een productieklare, statische site van voor Netlify.

## Structuur

Sinds december 2026 is dit een **Astro**-site (statisch, gebouwd door Netlify). De pagina's zien er pixel voor pixel
hetzelfde uit als de oude losse HTML-pagina's; de adressen (`/`, `/nl/`, `/de/`, `/es/` en de `success.html`-pagina's) zijn gelijk gebleven.

```
src/
├── pages/
│   ├── index.astro        Homepage Engels (standaardtaal)
│   ├── nl/index.astro     Homepage Nederlands (hier komt het blok "Laatste artikelen" van de blog)
│   ├── de/index.astro     Homepage Duits
│   ├── es/index.astro     Homepage Spaans
│   └── sitemap.xml.ts     Sitemap: 4 homepages met hreflang, plus de blog zodra die er is
├── layouts/Base.astro     Head (SEO per taal), wrapper, footer en /js/main.js
├── components/            Eén component per sectie (Hero, Kerncijfers, OverDeWoning, Galerij, Voorzieningen,
│                          Slaapkamers, Omgeving, Beoordelingen, Boeken, Contact), Nav, Footer (NL) en FooterTaal
└── data/
    ├── teksten.ts         Alle teksten per taal (nl, en, de, es), ook title/description en het schema
    └── site.ts            Naam, adres van de site en het menu (NL) + menu's van de andere talen
public/
├── css/style.css          Reset, :hover-states, mobiele overrides, taalwisselaar, opmaak van de blog
├── js/main.js             Footer-jaartal, galerij-lightbox, Netlify Forms (AJAX met fallback)
├── images/                Alle foto's (gallery/thumb en gallery/full voor de galerij)
├── success.html, nl/ de/ es/success.html   Bedankpagina's na het contactformulier
└── robots.txt
netlify.toml               Build (npm run build → dist), headers, ingang /portaal en /portal
```

## Teksten aanpassen

Alle teksten staan in `src/data/teksten.ts`, per taal en per sectie. Pas een tekst daar aan; de opmaak staat in de
componenten. Het menu staat in `src/data/site.ts`.

## Blog (portaal van JAVAKA)

De eigenaar kan via `casa-verde-benitachell.netlify.app/portaal` een Nederlandstalige blog aanzetten. Het portaal bouwt
die dan automatisch in: pagina's op `/blog/`, een menu-item in het Nederlandse menu (of een link in de Nederlandse
footer) en eventueel een blok "Laatste artikelen" op `/nl/`. De andere talen veranderen niet. Zie `CLAUDE.md`.

## Wat is er gedaan (en wat niet)

_Hieronder de geschiedenis van de oorspronkelijke statische versie (paden zijn sindsdien verhuisd naar `public/` en `src/`)._

Het **ontwerp zelf is niet aangepast** — alle teksten, kleuren, lay-out, foto's en typografie zijn exact hetzelfde gebleven. Wat wél is aangepakt:

- **Netlify-ready structuur**: het originele bestand was een "Claude Design"-preview-bundle (alle content/afbeeldingen/fonts zaten als base64 verstopt in één HTML-bestand, met een intern preview-script dat alleen in de design-tool werkt). Dat is nu omgezet naar een normale, valide statische site: losse `index.html`, `css/style.css`, `js/main.js` en losse afbeeldingsbestanden in `images/`.
- **Fonts**: de fonts (Cormorant Garamond en Work Sans) worden nu via Google Fonts geladen in plaats van als ingebakken bestanden — zelfde lettertypen, lichter gewicht, sneller laden.
- **Contactformulier + Netlify Forms**: de oorspronkelijke design had geen contactformulier (alleen een link naar Booking.com). Er is een nieuwe sectie "Get in touch" toegevoegd — met naam, e-mail, gewenste periode en bericht — in dezelfde stijl als de rest van de pagina, met volledige Netlify Forms-integratie (geen backend nodig).
- **`:hover`-states**: de export gebruikte een niet-standaard `style-hover="..."` attribuut van de design-tool dat browsers negeren. Dit is omgezet naar echte CSS `:hover`-regels, zodat de knop- en link-hover-effecten nu ook echt werken.
- **SEO**: elke taalpagina heeft eigen title/description/keywords, Open Graph- en Twitter Card-tags, `og:locale` + `og:locale:alternate` (naar de andere 3 talen), canonical URL, `hreflang`-links naar alle taalversies (en/nl/de/es/x-default), en JSON-LD structured data (`LodgingBusiness`) met `inLanguage`.
- **Responsive/mobiel**: de originele export had geen enkele media query (vaste grid-lay-outs zoals 2- en 3-koloms grids zouden op mobiel volledig fout weergeven). Er zijn `class`-hooks toegevoegd (zonder bestaande `style="..."` aan te passen) plus responsive CSS-overrides in `css/style.css`, zodat alles goed werkt vanaf ongeveer 320px breed.
- **Meertaligheid (NL/DE/ES/EN)**: aparte statische pagina per taal (beter voor SEO dan een JavaScript-taalwisselaar — elke taal is apart indexeerbaar door Google). Een compacte vlaggen-schakelaar in de navigatiebalk (herbruikbare inline SVG-vlaggen, geen emoji — die renderen inconsistent op Windows) linkt tussen `/`, `/nl/`, `/de/` en `/es/`. Elk taalcontactformulier heeft een eigen Netlify Forms-naam (`contact-en`/`contact-nl`/`contact-de`/`contact-es`) zodat aanvragen per taal herkenbaar zijn in het Netlify-dashboard, en wijst naar zijn eigen vertaalde bedankpagina.
- **Fotogalerij**: 27 foto's uit de map `foto`s/` (huis, kamers, resort, strand) verwerkt tot een galerij tussen "Over de woning" en "Voorzieningen", op elke taalpagina met eigen vertaalde alt-teksten. Slider in Booking.com/Airbnb-stijl: één grote hoofdfoto met pijltjes en een teller (bv. "4 / 27"), en daaronder een duimnagel-strook van alle 27 foto's om direct naar een specifieke foto te springen — zelfde opzet op elk schermformaat, inclusief swipen op mobiel. Klik/tik op de hoofdfoto voor een volledig-scherm lightbox (PhotoSwipe v5 via CDN) met pijltjesnavigatie en pinch-to-zoom, geopend op precies de foto die je aan het bekijken was. Duimnagels zijn kleine WebP-afbeeldingen (met JPG-fallback via `<picture>`); de hoofdfoto en lightbox laden de volledige resolutie pas op het moment dat je die foto bekijkt. Alle 27 originele foto's staan ook nog als backup in `foto`s/` (niet in git, zie `.gitignore`).
- **README + Git/Netlify-ready structuur** (dit bestand, `.gitignore`, `netlify.toml`).

## Voor je live gaat op een eigen domein

1. **Domein**: zet het echte adres in `astro.config.mjs` (`site`), `src/data/site.ts` (`url`), `public/robots.txt` en in `teksten.ts` (de `image` in het schema).
2. **Netlify Forms**: de 4 formulieren (`contact-en`/`-nl`/`-de`/`-es`) worden bij elke deploy gevonden. E-mailmeldingen stel je in bij **Site settings → Forms**.

## Lokaal bekijken

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # bouwt naar dist/
```

## Deployen

Netlify bouwt zelf bij elke push naar `main` (`npm run build`, publiceert `dist/`, Node 22; staat in `netlify.toml`).
