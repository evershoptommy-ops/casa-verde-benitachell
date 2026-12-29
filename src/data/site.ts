// Gegevens van de site. Nav.astro leest het menu hieruit; de blog (portaal van JAVAKA) voegt zijn
// menu-item toe aan `menu`. Dat is het Nederlandse menu: de blog is Nederlandstalig en staat alleen in het NL-menu.

export const site = {
  naam: 'Casa Verde',
  url: 'https://casa-verde-benitachell.netlify.app',
  /** Homepage die het blok "Laatste artikelen" kan krijgen (de blog is Nederlands). */
  blogHome: 'src/pages/nl/index.astro',
};

// Hoofdmenu van de Nederlandse pagina's. Op de telefoon toont de nav alleen logo, vlaggen en de boekknop.
export const menu = [
  { href: '/nl/#about', tekst: 'De Woning' },
];

// Menu's van de andere talen.
export const menus = {
  en: [{ href: '/#about', tekst: 'The Home' }],
  de: [{ href: '/de/#about', tekst: 'Das Zuhause' }],
  es: [{ href: '/es/#about', tekst: 'La Vivienda' }],
};
