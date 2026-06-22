import type { CampsiteConfig } from "../types";

const IMG = "/campsites/sonnencamping-stubai";

const sonnencampingStubai: CampsiteConfig = {
  name: "Sonnencamping Stubai",
  shortName: "Sonnencamping",
  slug: "sonnencamping-stubai",
  ort: "Telfes im Stubaital",
  region: "Tirol",
  brandKind: "Camping",
  regionLong: "Stubaital · Tirol · Österreich",

  heroVariant: "center",

  claim: "Am sonnigsten Platz im Stubaital",
  claimEmphasis: "sonnigsten Platz",
  emailDetail: "die sonnige Lage auf dem Plateau über dem Stubaital",
  intro:
    "Klein, fein und gemütlich auf einem sonnigen Plateau über dem Stubaital: 26 Standplätze inmitten grüner Wiesen, fernab vom Straßenverkehr. Das Stubay liegt direkt nebenan, die Bahn hält vor der Tür.",

  statement: {
    text: "Inmitten grüner Wiesen, fernab vom Verkehr, fühlst du dich auf einem von 26 Plätzen schnell wie zuhause.",
    emphasis: "wie zuhause",
  },

  pillars: [
    {
      title: "Sonnigstes Plateau",
      text: "Auf einem sonnenverwöhnten Hochplateau über dem Tal — mit weitem Blick auf die Stubaier Berge.",
      image: { src: `${IMG}/gallery-085bc354d5.webp`, alt: "Sonnencamping Stubai auf dem Plateau mit Blick auf die Stubaier Alpen" },
    },
    {
      title: "Stubay gleich nebenan",
      text: "Erlebnisbad, Rutschen und Sauna grenzen direkt an den Platz — als Gast mit 10 % Rabatt.",
      image: { src: `${IMG}/gallery-0f8fe66df8.webp`, alt: "Erlebnisbad Stubay mit Außenpool neben dem Sonnencamping Stubai" },
    },
    {
      title: "Bahn vor der Tür",
      text: "Die Stubaitalbahn hält direkt neben dem Platz — die Anreise gelingt entspannt und autofrei.",
      image: { src: `${IMG}/gallery-1428ebd477.webp`, alt: "Stubaitalbahn fährt durch das Tal beim Sonnencamping Stubai" },
    },
  ],

  usps: [
    "Sonniges Hochplateau",
    "Stubay & Sauna nebenan",
    "Bahnhaltestelle am Platz",
    "Sommer wie Winter offen",
    "Kostenloses WLAN",
    "Brot & Eier vom Hof",
  ],

  trust: {
    heading: "Klein, fein — mittendrin im Stubaital",
    headingEmphasis: "mittendrin",
    intro:
      "Nur 26 Stellplätze, ruhige Lage abseits der Straße und das Erlebnisbad Stubay direkt nebenan: hier ist Camping noch klein, fein und persönlich geführt.",
  },

  awards: [],

  saison: { von: "Januar", bis: "Dezember" },

  hero: {
    aerial: { src: `${IMG}/gallery-8c49e5315a.webp`, alt: "Sonnencamping Stubai: Stellplätze und Chalet auf sonnigem Plateau mit Bergpanorama" },
  },

  camping: {
    heading: "Unser Campingplatz im Stubaital",
    intro:
      "Inmitten grüner Wiesen, fernab vom Straßenverkehr: 26 Standplätze für Camper, Wohnwagen und Zelt — mit modernen Sanitäranlagen, WLAN und Skiraum.",
    features: [
      {
        title: "Schrankengesicherte Einfahrt",
        text: "Die Einfahrt ist durch einen Schranken gesichert und während der Öffnungszeiten geöffnet — ruhig und sicher.",
        image: { src: `${IMG}/gallery-115ab36f46.webp`, alt: "Einfahrt des Sonnencamping Stubai mit Bergblick" },
      },
      {
        title: "Wintersaison vor der Tür",
        text: "Schlick 2000 liegt nur 2 km entfernt — am Platz trocknet ein Skiraum mit Schuhtrockner deine Ausrüstung.",
        image: { src: `${IMG}/gallery-0b4d2e3ad5.webp`, alt: "Skifahren im Skigebiet Schlick 2000 nahe Telfes" },
      },
      {
        title: "10 % Rabatt im Stubay",
        text: "Als Sonnencamping-Gast erhältst du 10 % Rabatt auf den Eintritt ins Erlebnisbad Stubay direkt nebenan.",
        image: { src: `${IMG}/gallery-875787abeb.webp`, alt: "Außenpool und Glasfassade des Erlebnisbads Stubay in Telfes im Sommer" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Erlebnisse rings ums Stubaital",
    intro:
      "Vom Erlebnisbad bis zum Gletscher: Der Platz ist der perfekte Ausgangspunkt für Sport, Wandern und Ausflüge in den Tiroler Alpen.",
    items: [
      {
        title: "Snowpark Schlick 2000",
        text: "Im Skigebiet Schlick 2000 warten nur 2 km entfernt Pisten, Freeride-Hänge und ein Snowpark.",
        image: { src: `${IMG}/gallery-a13bf27218.webp`, alt: "Freeskiing im Snowpark Schlick 2000" },
      },
      {
        title: "Baumhausweg Schlick 2000",
        text: "Der Baumhausweg in Schlick 2000 lädt Familien zum Entdecken und Klettern ein — rund 2 km entfernt.",
        image: { src: `${IMG}/gallery-8daa0dd88c.webp`, alt: "Baumhaus am Baumhausweg Schlick 2000" },
      },
      {
        title: "Greifvogelpark & Naturlehrweg",
        text: "Der Greifvogelpark Telfes und der Naturlehrweg liegen nur wenige Kilometer vom Platz entfernt.",
        image: { src: `${IMG}/gallery-cc6a12f1fd.webp`, alt: "Familie am Naturlehrweg im Stubaital" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Stubaital",
    modes: [
      { title: "Mit dem Auto", text: "Über die Brennerautobahn A13, Abfahrt Schönberg, weiter ins Stubaital nach Telfes." },
      { title: "Mit der Bahn", text: "Die Stubaitalbahn bringt dich umweltfreundlich bis zur Haltestelle direkt neben dem Platz." },
      { title: "Mit dem Flugzeug", text: "Der Flughafen Innsbruck liegt rund 15 km entfernt — von dort weiter mit Bahn oder Auto." },
    ],
  },

  galerie: {
    heading: "Eindrücke aus dem Stubaital",
    headingEmphasis: "Stubaital",
    intro:
      "Bad, Bahn und Berge: ein paar Eindrücke vom Platz und seiner Umgebung im Herzen der Tiroler Alpen.",
    tag: "Sommer wie Winter",
    images: [
      { src: `${IMG}/gallery-f235963a0d.webp`, alt: "Scheibenweg Schlick 2000 mit Blick ins Tal" },
      { src: `${IMG}/gallery-1c1bb938fd.webp`, alt: "Swarovski Kristallwelten in Wattens" },
      { src: `${IMG}/gallery-c970109b74.webp`, alt: "Stubaitalbahn unterwegs im Stubaital" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz an der Sonne",
    headingEmphasis: "an der Sonne",
    intro:
      "Wähle Unterkunft, Zeitraum und Personen — wir melden uns persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "ab-Preise Nebensaison · Stellplatz inkl. 2 Erwachsene (Zelt 1 Person) · zzgl. Strom € 4, Kurtaxe € 4,80 & Umweltbeitrag € 1 pro Person/Nacht",
    highlight: { title: "Stubay inklusive Rabatt", text: "Als Gast 10 % Rabatt im Erlebnisbad nebenan." },
    categories: [
      { id: "stellplatz", label: "Stellplatz Camper/Wohnwagen", perNight: 27, perExtraGuest: 8 },
      { id: "stellplatzGross", label: "Camper ab 7 m", perNight: 29, perExtraGuest: 8 },
      { id: "zelt", label: "Zeltplatz (1 Person)", perNight: 15 },
    ],
  },

  kontakt: {
    coords: { lat: 47.160606, lng: 11.354111 },
    tel: "+43 (0)5225 64042",
    telHref: "tel:+43522564042",
    mail: "info@sonnencamping-stubai.at",
    adresse: "Landesstraße 3 · 6165 Telfes im Stubaital · Tirol",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Galerie", href: "#galerie" },
    { label: "Preise & Lage", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default sonnencampingStubai;
