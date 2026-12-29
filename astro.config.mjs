import { defineConfig } from 'astro/config';

// Casa Verde, Benitachell. Zet bij een eigen domein het echte adres hieronder (ook in public/robots.txt).
export default defineConfig({
  site: 'https://casa-verde-benitachell.netlify.app',
  // Geen samenvoegen van inline styles of HTML-opmaak: de pagina's moeten 1-op-1 gelijk blijven aan het ontwerp.
  compressHTML: false,
});
