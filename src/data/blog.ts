// Instellingen van de blog. Ingevuld bij het inbouwen (blogportaal van JAVAKA of sjablonen/blogmodule).
// Het adres hoort bij de map in src/pages/: een ander adres = de map hernoemen (doet het portaal).
export const blog = {
  /** Sitecode in het blogportaal (voor de teller van gelezen blogs). */
  site: 'casa-verde-benitachell',
  /** Adres van het overzicht, met / aan begin en eind. */
  pad: '/blog/',
  /** Naam in menu, kruimelpad en schema. */
  naam: 'Blog',
  /** Kop en inleiding van het overzicht. */
  titel: 'Blog',
  intro: 'Tips, uitleg en antwoorden op vragen die we vaak krijgen.',
  /** Paginatitel en meta description van het overzicht. */
  seoTitel: 'Blog | Casa Benitachell',
  omschrijving: 'Tips, uitleg en antwoorden op veelgestelde vragen van Casa Benitachell.',
  /** Naam van het bedrijf (auteur en uitgever in het schema). */
  bedrijf: 'Casa Benitachell',
  /** Slotblok onder elk artikel: één duidelijke vervolgstap. */
  actie: { titel: 'Vragen of meteen een afspraak maken?', knop: 'Neem contact op', href: '/nl/#contact' },
};
