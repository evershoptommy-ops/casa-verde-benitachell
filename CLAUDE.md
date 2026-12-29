# Casa Verde (Benitachell)

Vakantiewoning-site in 4 talen (en op `/`, nl, de, es). Astro, statisch, hosting op Netlify
(repo evershoptommy-ops/casa-verde-benitachell, branch main; elke push = productie-deploy).

## Regels
- **Uiterlijk 1-op-1 houden.** De opmaak staat als inline styles in de componenten (uit de oorspronkelijke design-export)
  plus `public/css/style.css`. Verander die alleen op verzoek, en dan in alle talen.
- **Teksten** staan in `src/data/teksten.ts` (per taal, per sectie). Nieuwe tekst = in alle 4 talen.
- `compressHTML: false` in `astro.config.mjs` laten staan: zo blijft de witruimte (en dus de opmaak) gelijk aan het ontwerp.
- Geen reviews, scores of andere cijfers verzinnen.

## Klaar voor de blog (portaal van JAVAKA)
De blog is **Nederlands** en komt alleen op de Nederlandse kant. Het portaal bouwt hem automatisch in; daarvoor:
- Het NL-menu staat alleen in `src/data/site.ts` (`menu`); `Nav.astro` leest het. De andere talen: `menus`.
- `site.blogHome = 'src/pages/nl/index.astro'`: daar komt het blok "Laatste artikelen".
- `src/pages/nl/index.astro` heeft elke sectie als component op een eigen regel.
- `Footer.astro` is de Nederlandse footer (ook op de blog), met gewone `<a>`-links op een eigen regel; `FooterTaal.astro` is voor en/de/es.
- `Base.astro` met de props `title`, `description`, `noindex` (zoals de blogpagina's die gebruiken); zonder `home` krijgt
  een pagina de navigatie in een donkere balk (`.site-kop`).
- Geen `src/content/config.ts`. De blog voegt zelf `src/content.config.ts` toe.
- De blogopmaak staat onderaan `public/css/style.css` (koppen in Cormorant Garamond, accent #BC6644).
- `src/pages/sitemap.xml.ts` neemt de blog en zijn artikelen vanzelf mee.
