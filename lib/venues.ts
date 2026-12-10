// Venue data model and verified dataset for PlayNest Munich.
//
// Content rules (see rules.md): every venue is a real, currently operating place;
// every detail comes from a source listed in `sources`; anything that could not be
// verified is left out (optional fields). Transit stops and lines were checked
// against MVG/MVV data. Re-check entries regularly and update `lastChecked`.

export type Category = "indoor-play" | "play-cafe" | "museum" | "ekiz";

export type Region =
  | "Innenstadt"
  | "Nord"
  | "Süd"
  | "Ost"
  | "West"
  | "Landkreis München"
  | "Umland";

export type PriceLevel = "free" | "low" | "medium" | "high";

export type Amenity =
  | "stroller-friendly"
  | "changing-table"
  | "nursing-room"
  | "cafe"
  | "parking"
  | "wheelchair-accessible"
  | "birthday-parties"
  | "baby-area";

export type TransitMode = "U-Bahn" | "S-Bahn" | "Tram" | "Bus";

export interface TransitAccess {
  station: string;
  mode: TransitMode;
  lines: string[];
  /** Only set when a source states the walking time. */
  walkMinutes?: number;
}

export interface Source {
  label: string;
  url: string;
}

export interface Venue {
  id: string;
  name: string;
  category: Category;
  description: string;
  address: string;
  region?: Region;
  district?: string;
  /** Verified age range in years (inclusive). ageMax 99 = no upper limit stated. */
  ageMin?: number;
  ageMax?: number;
  ageNote?: string;
  /** Price level based on a child's ticket: free / ≤ €5 / €5–12 / > €12. */
  price?: PriceLevel;
  priceNote?: string;
  openingHours?: string;
  amenities: Amenity[];
  transit: TransitAccess[];
  website: string;
  sources: Source[];
  /** ISO date (YYYY-MM-DD) when the details were last checked against the sources. */
  lastChecked: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "indoor-play": "Indoor play area",
  "play-cafe": "Toddler play café",
  museum: "Museum",
  ekiz: "Eltern-Kind-Zentrum",
};

export const REGIONS: Region[] = [
  "Innenstadt",
  "Nord",
  "Süd",
  "Ost",
  "West",
  "Landkreis München",
  "Umland",
];

export const PRICE_LABELS: Record<PriceLevel, string> = {
  free: "Free for children",
  low: "€",
  medium: "€€",
  high: "€€€",
};

export const AMENITY_LABELS: Record<Amenity, string> = {
  "stroller-friendly": "Stroller-friendly",
  "changing-table": "Changing table",
  "nursing-room": "Nursing room",
  cafe: "Café / snacks",
  parking: "Parking",
  "wheelchair-accessible": "Wheelchair accessible",
  "birthday-parties": "Birthday parties",
  "baby-area": "Baby / crawling area",
};

export const TRANSIT_MODES: TransitMode[] = ["U-Bahn", "S-Bahn", "Tram", "Bus"];

export interface AgeGroup {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const AGE_GROUPS: AgeGroup[] = [
  { id: "toddler", label: "Toddlers (1–3)", min: 1, max: 3 },
  { id: "preschool", label: "Preschool (3–6)", min: 3, max: 6 },
  { id: "school", label: "School age (6–10)", min: 6, max: 10 },
];

/** Google Maps search link for the venue's name and verified address. */
export function googleMapsUrl(v: Venue): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.address}`)}`;
}

/** Google Maps public-transport directions to the venue (uses MVV timetable data). */
export function transitDirectionsUrl(v: Venue): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.address)}&travelmode=transit`;
}

const CHECKED = "2026-12-09";
const STAMMSTRECKE = ["S1", "S2", "S3", "S4", "S5", "S6", "S8"];

export const venues: Venue[] = [
  // ── Museums ────────────────────────────────────────────────────────────
  {
    id: "deutsches-museum-kinderreich",
    name: "Deutsches Museum – Kinderreich",
    category: "museum",
    description:
      "Hands-on area for young children in the Deutsches Museum: climb into a giant guitar, play with a marble run, pedal a flying machine and sit in a 1950s fire engine.",
    address: "Museumsinsel 1, 80538 München",
    district: "Ludwigsvorstadt-Isarvorstadt",
    region: "Innenstadt",
    ageMin: 3,
    ageMax: 8,
    ageNote: "For children aged 3–8. Children under 12 must be with an adult.",
    price: "medium",
    priceNote:
      "Adults €18; reduced €11 (ages 6–17); family €40; children up to age 5 free. Marble-run marbles €1.",
    openingHours:
      "Kinderreich daily 9:00–16:30 (last entry 16:15). The water area is closed until further notice. Strollers must be parked outside the Kinderreich.",
    amenities: ["changing-table", "nursing-room", "cafe", "wheelchair-accessible"],
    transit: [
      { station: "Deutsches Museum", mode: "Tram", lines: ["17"] },
      { station: "Isartor", mode: "S-Bahn", lines: STAMMSTRECKE },
      { station: "Rosenheimer Platz", mode: "S-Bahn", lines: STAMMSTRECKE },
      { station: "Fraunhoferstraße", mode: "U-Bahn", lines: ["U1", "U2"] },
    ],
    website: "https://www.deutsches-museum.de/museumsinsel/ausstellung/kinderreich",
    sources: [
      { label: "Kinderreich", url: "https://www.deutsches-museum.de/museumsinsel/ausstellung/kinderreich" },
      { label: "Prices", url: "https://www.deutsches-museum.de/museumsinsel/besuch/preise-und-tickets" },
      { label: "Directions", url: "https://www.deutsches-museum.de/museumsinsel/besuch/anfahrt-und-lageplan" },
      { label: "Families", url: "https://www.deutsches-museum.de/museumsinsel/besuch/besuch-planen/besuch-als-familie" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:69" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "deutsches-museum-verkehrszentrum",
    name: "Deutsches Museum Verkehrszentrum",
    category: "museum",
    description:
      "The Deutsches Museum's transport museum with halls on city transport, travel and mobility. Its children's area in Halle III is for playing, tinkering, painting, building and sliding.",
    address: "Am Bavariapark 5, 80339 München",
    district: "Schwanthalerhöhe",
    region: "West",
    ageNote: "No age range stated. Children under 12 must be with an adult. 'Känguru' tours for parents with babies (0–12 months).",
    price: "medium",
    priceNote: "Adults €11; reduced €7 (ages 6–17); family €25 (€16 with Munich Familienpass); children up to age 5 free.",
    openingHours: "Daily 9:00–17:00; children's area 9:00–16:30.",
    amenities: ["wheelchair-accessible"],
    transit: [
      { station: "Schwanthalerhöhe", mode: "U-Bahn", lines: ["U4", "U5"] },
      { station: "Schwanthalerhöhe", mode: "Bus", lines: ["53"] },
      { station: "Theresienhöhe", mode: "Bus", lines: ["134"] },
      { station: "Hackerbrücke", mode: "S-Bahn", lines: STAMMSTRECKE, walkMinutes: 15 },
    ],
    website: "https://www.deutsches-museum.de/verkehrszentrum",
    sources: [
      { label: "Verkehrszentrum", url: "https://www.deutsches-museum.de/verkehrszentrum" },
      { label: "Prices", url: "https://www.deutsches-museum.de/verkehrszentrum/besuch/preise-und-tickets" },
      { label: "Directions", url: "https://www.deutsches-museum.de/verkehrszentrum/besuch/anfahrt-und-lageplan" },
      { label: "Children's area", url: "https://www.deutsches-museum.de/verkehrszentrum/ausstellungen/kinderbereich" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "museum-mensch-und-natur",
    name: "Museum Mensch und Natur",
    category: "museum",
    description:
      "Natural history museum in Schloss Nymphenburg with exhibitions on the Earth, minerals and the history of life, an earthquake simulator, and a playful nature exhibit where children solve riddles at the push of a button.",
    address: "Schloss Nymphenburg, 80638 München",
    district: "Neuhausen-Nymphenburg",
    region: "West",
    ageNote: "No overall target age. Children's programmes for ages 5–13. Children under 12 must be with an adult.",
    price: "free",
    priceNote: "Under 18 free. Adults €3.50, reduced €2.50, Sundays €1. Cash only.",
    openingHours: "Tue–Fri 9:00–17:00; Sat, Sun and holidays 10:00–18:00. Closed 24, 25, 31 Dec and 1 Jan.",
    amenities: ["cafe", "wheelchair-accessible", "parking", "birthday-parties"],
    transit: [
      { station: "Schloss Nymphenburg", mode: "Tram", lines: ["17"] },
      { station: "Schloss Nymphenburg", mode: "Bus", lines: ["51", "151"] },
    ],
    website: "https://mmn-muenchen.snsb.de/",
    sources: [
      { label: "Opening hours & tickets", url: "https://mmn-muenchen.snsb.de/oeffnungszeiten-tickets/" },
      { label: "Directions", url: "https://mmn-muenchen.snsb.de/anfahrt/" },
      { label: "Kids & families", url: "https://mmn-muenchen.snsb.de/kinder-familien/" },
      { label: "Accessibility", url: "https://mmn-muenchen.snsb.de/besucherinnen-und-besucher-mit-besonderen-beduerfnissen/" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "kindermuseum-muenchen",
    name: "Kindermuseum München",
    category: "museum",
    description:
      "A museum made for children with changing hands-on exhibitions; the current one, 'Iss Was ?!', is about smelling, eating and tasting.",
    address: "Willy-Brandt-Allee 10, 81829 München",
    district: "Trudering-Riem",
    region: "Ost",
    ageMin: 4,
    ageMax: 12,
    ageNote: "Current exhibition for ages 4–12 and families with children from 4.",
    price: "medium",
    priceNote: "€5.50 per person from age 4; family ticket €16 (up to 5 people, max. 2 adults).",
    openingHours:
      "School term: Thu–Fri 14:00–17:00, Sat–Sun 10:00–17:00. School holidays: Tue–Sun 10:00–17:00. Closed 24–26, 28, 31 Dec and 1 Jan.",
    amenities: ["wheelchair-accessible", "cafe", "birthday-parties"],
    transit: [{ station: "Messestadt West", mode: "U-Bahn", lines: ["U2", "U7", "U8"] }],
    website: "https://www.kindermuseum-muenchen.de/",
    sources: [
      { label: "Visitor info", url: "https://www.kindermuseum-muenchen.de/besucherinfo/" },
      { label: "Birthdays", url: "https://www.kindermuseum-muenchen.de/geburtstag-feiern/" },
      { label: "Museum café", url: "https://www.kindermuseum-muenchen.de/museumscafe/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:1250" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "spielzeugmuseum-muenchen",
    name: "Spielzeugmuseum München",
    category: "museum",
    description:
      "Historic toys on four floors of the Old Town Hall tower: dolls, model trains and steam engines, teddy bears, tin toys and robots. A museum for looking rather than playing.",
    address: "Marienplatz 15, 80331 München",
    district: "Altstadt-Lehel",
    region: "Innenstadt",
    price: "low",
    priceNote: "Adults €8; children (up to 17) €3; family €16 (2 adults + 3 children). Cash only.",
    openingHours: "Daily 10:00–17:30.",
    amenities: [],
    transit: [
      { station: "Marienplatz", mode: "U-Bahn", lines: ["U3", "U6"] },
      { station: "Marienplatz", mode: "S-Bahn", lines: STAMMSTRECKE },
    ],
    website: "https://www.spielzeugmuseummuenchen.de/",
    sources: [
      { label: "Admission", url: "https://www.spielzeugmuseummuenchen.de/eintritt" },
      { label: "Directions", url: "https://www.spielzeugmuseummuenchen.de/stadtplan" },
      { label: "muenchen.de", url: "https://www.muenchen.de/sehenswuerdigkeiten/museen/spielzeugmuseum" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:2" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "palaeontologisches-museum",
    name: "Paläontologisches Museum München",
    category: "museum",
    description:
      "Free museum of fossil animals and plants, including dinosaurs and the skeleton of an extinct giant elephant. On Sunday openings children can do a quiz for a small prize.",
    address: "Richard-Wagner-Straße 10, 80333 München",
    district: "Maxvorstadt",
    region: "Innenstadt",
    ageNote: "Family tours for school-age children during school holidays (Wednesdays 14:00).",
    price: "free",
    priceNote: "Free admission.",
    openingHours:
      "Mon–Thu 8:00–16:00, Fri 8:00–14:00; first Sunday of the month 10:00–16:00. Closed weekends and holidays otherwise. First-floor exhibition is being rebuilt.",
    amenities: [],
    transit: [
      { station: "Königsplatz", mode: "U-Bahn", lines: ["U2", "U8"] },
      { station: "Stiglmaierplatz", mode: "U-Bahn", lines: ["U1"] },
      { station: "Königsplatz", mode: "Bus", lines: ["68", "100"] },
      { station: "Hauptbahnhof", mode: "S-Bahn", lines: ["S1–S8"], walkMinutes: 10 },
    ],
    website: "https://bspg.snsb.de/palaeontologisches-museum-muenchen/",
    sources: [
      { label: "Museum page", url: "https://bspg.snsb.de/palaeontologisches-museum-muenchen/" },
      { label: "Sunday openings", url: "https://bspg.snsb.de/sonntagsoeffnungen/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:100" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "sea-life-muenchen",
    name: "SEA LIFE München",
    category: "museum",
    description:
      "Aquarium in the Olympiapark with an underwater tunnel, many sharks and daily feeding shows.",
    address: "Willi-Daume-Platz 1, 80809 München",
    district: "Milbertshofen-Am Hart",
    region: "Nord",
    ageNote: "No general target age. Children under 15 must be with an adult. Birthday parties for ages 4–14.",
    priceNote: "Adults (15+) €20 online or €25 on site; under 2 free. Child prices are shown only in the online shop.",
    openingHours: "Usually 10:00–17:00, last entry 16:00 – check the calendar on the website.",
    amenities: ["changing-table", "wheelchair-accessible", "parking", "birthday-parties"],
    transit: [{ station: "Olympiazentrum", mode: "U-Bahn", lines: ["U3", "U8"], walkMinutes: 10 }],
    website: "https://www.visitsealife.com/muenchen/",
    sources: [
      { label: "Visitor info & FAQ", url: "https://www.visitsealife.com/muenchen/allgemeine-informationen/besucherinformationen-faqs/" },
      { label: "Directions", url: "https://www.visitsealife.com/muenchen/allgemeine-informationen/anreise/" },
      { label: "Tickets", url: "https://www.visitsealife.com/muenchen/tickets/" },
      { label: "Opening hours", url: "https://www.visitsealife.com/muenchen/allgemeine-informationen/oeffnungszeiten/" },
    ],
    lastChecked: CHECKED,
  },

  // ── Indoor play areas ──────────────────────────────────────────────────
  {
    id: "monkey-town-muenchen",
    name: "Monkey Town München",
    category: "indoor-play",
    description:
      "Large indoor play hall with a fun house, volcano and spider tower, slides, climbing, a ball pit, go-karts and laser games, plus a separate toddler area.",
    address: "Hansastraße 5, 80686 München",
    ageNote: "Tickets for toddlers (1–2) and children from 3.",
    price: "high",
    priceNote: "Toddlers (1–2) €7.90; children from 3 €13.90; accompanying adults €6.90. 10-visit cards available.",
    openingHours: "Mon–Thu 9:00–18:00, Fri–Sat 9:00–20:00, Sun 9:00–19:00; holidays and school breaks 9:00–20:00.",
    amenities: ["cafe", "parking", "baby-area", "birthday-parties"],
    transit: [
      { station: "Westendstraße", mode: "U-Bahn", lines: ["U4", "U5"] },
      { station: "Westendstraße", mode: "Tram", lines: ["18"] },
      { station: "Elsenheimerstraße", mode: "Bus", lines: ["62"] },
      { station: "Heimeranplatz", mode: "S-Bahn", lines: ["S4", "S6", "S7", "S20"] },
    ],
    website: "https://monkeytown.eu/de/muenchen/home",
    sources: [
      { label: "Home", url: "https://www.monkeytown.eu/de/muenchen/home" },
      { label: "Opening hours", url: "https://monkeytown.eu/de/muenchen/offnungszeiten" },
      { label: "Prices", url: "https://monkeytown.eu/de/muenchen/preise" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:260" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "kidstown-muenchen",
    name: "kidsTOWN München",
    category: "indoor-play",
    description:
      "Indoor play space for babies and young children with a crawling zone, play houses for pretend cooking and shopping, a climbing zone, ride-on cars, a reading corner and a ball pit.",
    address: "Helene-Mayer-Ring 14, 80809 München",
    district: "Milbertshofen-Am Hart",
    region: "Nord",
    ageMin: 0,
    ageMax: 5,
    ageNote: "Designed for children aged 0–5; older siblings welcome.",
    priceNote: "Prices shown in the online booking. Everyone needs a ticket; babies under 1 free.",
    openingHours: "Tue–Sun, sessions 9:30–12:00, 13:30–15:30 and 16:00–18:00; closed Mondays. Booking required.",
    amenities: ["changing-table", "cafe", "parking", "birthday-parties", "baby-area"],
    transit: [
      { station: "Olympiazentrum", mode: "U-Bahn", lines: ["U3", "U8"], walkMinutes: 8 },
      { station: "Helene-Mayer-Ring", mode: "Bus", lines: ["173"] },
    ],
    website: "https://kidstownmunich.de/",
    sources: [
      { label: "Home", url: "https://kidstownmunich.de/" },
      { label: "FAQ", url: "https://kidstownmunich.de/faq" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:350" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "wichtelwerk-muenchen",
    name: "WichtelWerk München",
    category: "indoor-play",
    description:
      "Indoor playground in Freiham for sliding, climbing and jumping, with an outdoor play meadow with swings in summer.",
    address: "Bertha-Kipfmüller-Straße 44, 81249 München",
    district: "Freiham",
    region: "West",
    ageMin: 0,
    ageMax: 10,
    ageNote: "For children aged 0–10.",
    price: "high",
    priceNote: "Under 1 free; ages 1–2 €9.50; ages 3–14 €15; adults €9; family €41. Card payment only.",
    openingHours: "Wed–Fri 15:00–19:00, Sat–Sun 10:00–19:00; closed Mon–Tue. Extra days over Christmas.",
    amenities: ["birthday-parties"],
    transit: [
      { station: "Freiham", mode: "S-Bahn", lines: ["S5", "S8"] },
      { station: "Freiham, Möbel Höffner", mode: "Bus", lines: ["143"] },
      { station: "Freiham Bf. (Süd)", mode: "Bus", lines: ["143", "157", "860"] },
    ],
    website: "https://wichtel-werk.de/",
    sources: [
      { label: "Home", url: "https://wichtel-werk.de/" },
      { label: "Prices & opening hours", url: "https://wichtel-werk.de/preise-und-oeffnungszeiten/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:1740" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "erdino",
    name: "Erdino",
    category: "indoor-play",
    description:
      "Indoor playground of over 4,000 m² with a 5 m climbing volcano, a climbing maze, bouncy castle, trampolines, electric karts, a toy train and a separate toddler area.",
    address: "Rennweg 57, 85435 Erding",
    district: "Erding",
    region: "Umland",
    ageNote: "Separate toddler area; tickets for under-3s and older children.",
    price: "high",
    priceNote: "Children €14; under 3 €8; crawling babies free; adults €7.",
    openingHours: "Mon–Fri 14:00–19:00; Sat, Sun, holidays and Bavarian school holidays 10:00–19:00.",
    amenities: ["cafe", "parking", "baby-area", "birthday-parties", "wheelchair-accessible"],
    transit: [
      { station: "Erding", mode: "S-Bahn", lines: ["S2"] },
      { station: "Rennweg", mode: "Bus", lines: ["523", "524"] },
      { station: "Anton-Huber-Straße", mode: "Bus", lines: ["512", "515", "523", "524"] },
    ],
    website: "https://www.erdino.de/",
    sources: [
      { label: "Opening hours", url: "https://www.erdino.de/oeffnungszeiten/index.php" },
      { label: "Prices", url: "https://www.erdino.de/preise/index.php" },
      { label: "Directions", url: "https://www.erdino.de/anfahrt/index.php" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09177:3261" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "maxx-arena-groebenzell",
    name: "MAXX Arena Gröbenzell",
    category: "indoor-play",
    description:
      "Indoor activity park with a three-level climbing playground, a soft-play ToddlerTown for babies and toddlers, trampolines and climbing walls.",
    address: "Industriestraße 28, 82194 Gröbenzell",
    district: "Gröbenzell",
    region: "Umland",
    ageMin: 0,
    ageMax: 99,
    ageNote: "ToddlerTown for ages 0–3 (with an adult); climbing playground from age 4.",
    price: "high",
    priceNote: "One area for 60 min from €13.99–16.99; ToddlerTown (120 min) ages 1–3 €10.99, under 1 free, companion €8.99. €1 off online.",
    openingHours: "Tue–Thu 15:00–20:00, Fri 14:00–20:00, Sat–Sun 9:00–20:00; school holidays daily 9:00–20:00.",
    amenities: ["cafe", "birthday-parties", "baby-area"],
    transit: [
      { station: "Gröbenzell", mode: "S-Bahn", lines: ["S3"] },
      { station: "Danziger Straße", mode: "Bus", lines: ["832"] },
      { station: "Am Zillerhof", mode: "Bus", lines: ["830", "832"] },
    ],
    website: "https://www.maxxarena.com/groebenzell",
    sources: [
      { label: "Gröbenzell", url: "https://www.maxxarena.com/groebenzell" },
      { label: "Opening hours", url: "https://www.maxxarena.com/oeffnungszeiten" },
      { label: "Prices", url: "https://www.maxxarena.com/preise" },
      { label: "ToddlerTown", url: "https://www.maxxarena.com/maxx-toddler-town" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09179:6683" },
    ],
    lastChecked: CHECKED,
  },

  {
    id: "kim-indoor-spielplatz",
    name: "KiM Indoor-Spielplatz",
    category: "indoor-play",
    description:
      "Seasonal indoor playground for babies and toddlers run by the non-profit KiM – Kinder in München, with spaces to play, romp, cuddle and read, plus a corner for snacks, changing and breastfeeding.",
    address: "Hanauer Straße 54, 80992 München",
    district: "Moosach",
    region: "Nord",
    ageMin: 0,
    ageMax: 3,
    ageNote: "Ages 0–3 only, with a caregiver. No registration needed.",
    price: "low",
    priceNote: "€3 per child, including a hot drink for the accompanying adult.",
    openingHours:
      "November to March (not on public or school holidays): Tue & Wed 10:00–12:00 and 14:30–16:30 (last entry 45 minutes before closing).",
    amenities: ["stroller-friendly", "changing-table", "baby-area"],
    transit: [
      { station: "Olympia-Einkaufszentrum", mode: "U-Bahn", lines: ["U1", "U3", "U7"] },
      { station: "Dessauerstraße", mode: "Bus", lines: ["50", "60", "163"] },
    ],
    website: "https://www.kim-muenchen.info/spiel-und-gemeinschaft/indoor-spielplatz/",
    sources: [
      { label: "Indoor playground", url: "https://www.kim-muenchen.info/spiel-und-gemeinschaft/indoor-spielplatz/" },
      { label: "Home", url: "https://www.kim-muenchen.info/" },
      { label: "Address", url: "https://www.kim-muenchen.info/about/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:360" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "familienzentrum-trudering-indoor",
    name: "Indoor-Spielplatz im Familienzentrum Trudering",
    category: "indoor-play",
    description:
      "Twice a week the family centre's gym room becomes a free indoor playground: a movement landscape of over 270 m² for climbing, jumping, running and balancing, with parents staying alongside.",
    address: "Dompfaffweg 10, 81827 München",
    district: "Trudering-Riem",
    region: "Ost",
    ageMin: 0,
    ageMax: 6,
    ageNote: "Ages 0–6, mainly toddlers 0–3; siblings welcome. Gym room on the 2nd floor.",
    price: "free",
    priceNote: "Free; voluntary contribution welcome (cash). No registration.",
    openingHours: "Tuesdays 15:00–17:00 and Fridays 9:15–11:15.",
    amenities: [],
    transit: [
      { station: "Gronsdorf", mode: "S-Bahn", lines: ["S4", "S6"] },
      { station: "Bahnstraße", mode: "Bus", lines: ["193"] },
    ],
    website: "https://www.familienzentrum.com/angebote-f%C3%BCr-familien/offene-treffs/indoor/",
    sources: [
      { label: "Indoor playground", url: "https://www.familienzentrum.com/angebote-f%C3%BCr-familien/offene-treffs/indoor/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09184:2130" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "munich-action-park-kids-area",
    name: "Munich Action Park – Kids Area",
    category: "indoor-play",
    description:
      "Dedicated children's area inside the Munich Action Park sports hall at the Olympiapark, with a kids' bouldering wall, a climbing frame with slide and a children's ninja course on soft flooring.",
    address: "Spiridon-Louis-Ring 3, 80809 München",
    ageMin: 3,
    ageMax: 9,
    ageNote: "Kids Area for ages 3–9; under-3s not admitted. One adult per two children. Online booking recommended at weekends.",
    price: "low",
    priceNote: "3-hour ticket: children 3–13 €5 plus a supervising adult (€8, reduced €6).",
    openingHours: "Mon–Fri 15:00–22:00; Sat–Sun 10:00–20:00.",
    amenities: ["cafe", "birthday-parties"],
    transit: [
      { station: "Olympiazentrum", mode: "U-Bahn", lines: ["U3", "U8"] },
      { station: "Gartenstraße", mode: "Tram", lines: ["27"] },
      { station: "Olympiapark Ost", mode: "Bus", lines: ["173"] },
    ],
    website: "https://www.olympiapark.de/de/sport/munich-action-park/move-climb/kids-area",
    sources: [
      { label: "Kids Area", url: "https://www.olympiapark.de/de/sport/munich-action-park/move-climb/kids-area" },
      { label: "Hours & prices", url: "https://www.olympiapark.de/de/sport/munich-action-park/move-climb" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:350" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "maxx-arena-kirchheim",
    name: "MAXX Arena Kirchheim",
    category: "indoor-play",
    description:
      "Indoor trampoline and activity park with a ninja course and climbing walls. There is no playground here; for the youngest it runs 'MAXX Minis', supervised trampoline sessions for ages 1–3 that must be booked.",
    address: "Hürderstraße 4, 85551 Kirchheim bei München",
    district: "Kirchheim bei München",
    region: "Landkreis München",
    ageMin: 1,
    ageMax: 99,
    ageNote: "MAXX Minis sessions for ages 1–3 with an adult. The indoor playground and ToddlerTown are only at MAXX Arena Gröbenzell.",
    price: "high",
    priceNote: "60 minutes, one area, from €13.99; MAXX Minis (ages 1–3) from €6.99.",
    openingHours:
      "Tue–Thu 15:00–20:00, Fri 14:00–20:00, Sat–Sun 9:00–20:00; school holidays daily 9:00–20:00. MAXX Minis: Tue & Wed 15:00–17:00, Sat & Sun 9:00–10:00.",
    amenities: ["cafe", "birthday-parties"],
    transit: [
      { station: "Heimstetten", mode: "S-Bahn", lines: ["S2"] },
      { station: "Hürderstraße", mode: "Bus", lines: ["262", "263"] },
    ],
    website: "https://www.maxxarena.com/kirchheim",
    sources: [
      { label: "Kirchheim", url: "https://www.maxxarena.com/kirchheim" },
      { label: "Tickets", url: "https://www.maxxarena.com/kirchheim/tickets" },
      { label: "Opening hours", url: "https://www.maxxarena.com/oeffnungszeiten" },
      { label: "MAXX Minis", url: "https://www.maxxarena.com/minis" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09184:2120" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "coco-loco-gruenwald",
    name: "Coco Loco – Die affenstarke Kinderwelt",
    category: "indoor-play",
    description:
      "Indoor play park of about 1,200 m² with climbing frames, an XXL bouncy castle with obstacle course and slide, trampolines and electric carts, plus a fenced area for the youngest children.",
    address: "Südliche Münchner Straße 35, 82031 Grünwald",
    district: "Grünwald",
    region: "Landkreis München",
    ageNote: "Child tickets from age 1; separate fenced toddler area.",
    price: "high",
    priceNote: "Children (from age 1) €15; adults €5. Electric carts €1 per ride. No outside food or drinks.",
    openingHours: "Mon–Fri 15:00–19:00; Sat–Sun 10:00–19:00 (from 10:00 on holidays and school holidays).",
    amenities: ["cafe", "birthday-parties", "baby-area"],
    transit: [{ station: "Ludwig-Thoma-Straße", mode: "Tram", lines: ["25"] }],
    website: "https://www.cocoloco-gruenwald.de/",
    sources: [
      { label: "Home", url: "https://www.cocoloco-gruenwald.de/" },
      { label: "Info (hours, prices, directions)", url: "https://www.cocoloco-gruenwald.de/infos/" },
      { label: "Birthdays", url: "https://www.cocoloco-gruenwald.de/geburtstage/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09184:2464" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "spielstadl-bergtierpark-blindham",
    name: "SpielStadl at BergTierPark Blindham",
    category: "indoor-play",
    description:
      "Indoor play barn of about 2,000 m² over three floors inside an animal park, with suspension bridges, swings, a flying gondola and giant slides, plus a heated toddler area with a sandpit and ride-on cars.",
    address: "Blindham 3, 85653 Aying",
    district: "Aying",
    region: "Landkreis München",
    ageNote: "Heated toddler area (Zwergerlstall) on the ground floor. Under-16s must be with an adult.",
    price: "medium",
    priceNote: "Entry via the animal park ticket: adults €13, children €11, under 1 free. Socks or indoor shoes required.",
    openingHours:
      "Daily all year. Winter: from 10:00, last entry 16:00, SpielStadl until 18:00. The upper floors are unheated – dress warmly in winter.",
    amenities: ["changing-table", "cafe", "parking", "baby-area"],
    transit: [
      { station: "Blindham", mode: "Bus", lines: ["277"] },
      { station: "Großhelfendorf", mode: "S-Bahn", lines: ["S5"] },
    ],
    website: "https://www.bergtierpark.de/spielstadl/",
    sources: [
      { label: "SpielStadl", url: "https://www.bergtierpark.de/spielstadl/" },
      { label: "Prices", url: "https://www.bergtierpark.de/besucherinfo/eintrittspreise/" },
      { label: "Contact & directions", url: "https://www.bergtierpark.de/besucherinfo/kontakt-anfahrt/" },
      { label: "Changing room", url: "https://www.bergtierpark.de/service/wickelraum/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09184:4427" },
    ],
    lastChecked: CHECKED,
  },

  // ── Toddler play cafés ─────────────────────────────────────────────────
  {
    id: "kindercafe-zuckertag",
    name: "Kindercafé Zuckertag",
    category: "play-cafe",
    description:
      "Weekend play café with a two-level play landscape, slide and ball pit, a separate baby landscape, and barista coffee and homemade cake for parents.",
    address: "Ehrengutstraße 10, 80469 München",
    district: "Ludwigsvorstadt-Isarvorstadt",
    region: "Innenstadt",
    ageMin: 0,
    ageMax: 6,
    ageNote: "For children up to 6, with a baby landscape for the youngest.",
    price: "high",
    priceNote: "€15 per 3-hour ticket for one parent and all their own children; monthly pass €20.",
    openingHours: "October–April: Sat and Sun 9:00–18:00.",
    amenities: ["changing-table", "stroller-friendly", "wheelchair-accessible", "cafe", "birthday-parties", "baby-area"],
    transit: [
      { station: "Ehrengutstraße", mode: "Bus", lines: ["62"] },
      { station: "Roecklplatz", mode: "Bus", lines: ["132"] },
      { station: "Goetheplatz", mode: "U-Bahn", lines: ["U3", "U6"] },
      { station: "Implerstraße", mode: "U-Bahn", lines: ["U3", "U6"] },
    ],
    website: "https://kindercafe-zuckertag.de/",
    sources: [
      { label: "Kindercafé", url: "https://kindercafe-zuckertag.de/kindercafe-muenchen" },
      { label: "Directions", url: "https://kindercafe-zuckertag.de/anfahrt-kontakt" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:146" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "mini-moment-kids-cafe",
    name: "Mini Moment Kids Café",
    category: "play-cafe",
    description:
      "Kids' café with a soft area for crawlers (0–3) and a creative area with a large wooden climbing structure (3–5), plus coffee, waffles and snacks for parents.",
    address: "Guldeinstraße 48, 80339 München",
    district: "Schwanthalerhöhe",
    region: "West",
    ageMin: 0,
    ageMax: 5,
    ageNote: "Ages 0–5 with a parent; soft area 0–3, climbing area 3–5.",
    price: "medium",
    priceNote: "Per 2-hour slot: under 1 €3, children €6, adults €6; family (2+2) €22.",
    openingHours: "Mon–Fri 10:00–18:30, Sat–Sun 11:00–17:00.",
    amenities: ["changing-table", "stroller-friendly", "cafe", "birthday-parties", "baby-area"],
    transit: [
      { station: "Barthstraße", mode: "Tram", lines: ["18", "19", "29"] },
      { station: "Astallerstraße", mode: "Bus", lines: ["62"] },
      { station: "Heimeranplatz", mode: "U-Bahn", lines: ["U4", "U5"] },
      { station: "Donnersbergerbrücke", mode: "S-Bahn", lines: ["S1–S8"] },
    ],
    website: "https://minimomentkids.de/",
    sources: [
      { label: "Home", url: "https://minimomentkids.de/" },
      { label: "Prices", url: "https://minimomentkids.de/preise/" },
      { label: "Contact", url: "https://minimomentkids.de/contact/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:64" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "kleine-sportgeister-turncafe",
    name: "Kleine Sportgeister – Das Turncafé",
    category: "play-cafe",
    description:
      "Movement café for babies and toddlers with a play area, a café area and a changing movement room with gym mats and soft foam equipment.",
    address: "Hiltenspergerstraße 43, 80796 München",
    district: "Schwabing-West",
    region: "Nord",
    ageMin: 0,
    ageMax: 3,
    ageNote: "For children aged 0–36 months with an adult.",
    price: "medium",
    priceNote: "Mornings €6.50 per person (under 12 months €2.50); afternoons €8 (online booking). Cash only.",
    openingHours: "Tue, Thu, Fri 10:00–12:15; Tue–Thu 15:30–18:00 (afternoons by reservation). Changes posted daily on the website.",
    amenities: ["cafe", "birthday-parties", "baby-area"],
    transit: [
      { station: "Hohenzollernplatz", mode: "U-Bahn", lines: ["U2", "U8"] },
      { station: "Hohenzollernplatz", mode: "Tram", lines: ["12", "27"] },
      { station: "Nordbad", mode: "Bus", lines: ["53", "59", "154"] },
    ],
    website: "https://www.kleine-sportgeister.de/",
    sources: [
      { label: "Opening hours", url: "https://www.kleine-sportgeister.de/öffnungszeiten-turncafe/" },
      { label: "Prices", url: "https://www.kleine-sportgeister.de/öffnungszeiten-turncafe/eintrittspreise/" },
      { label: "Address", url: "https://www.kleine-sportgeister.de/about/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:140" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "mamas-kindercafe",
    name: "Mama's Kindercafé",
    category: "play-cafe",
    description:
      "Family café with a gym level and a play level where children run around while parents have coffee, cake or lunch. Visitor numbers are limited, so booking is recommended.",
    address: "Wolfratshauser Straße 288, 81479 München",
    district: "Solln",
    region: "Süd",
    price: "low",
    priceNote: "Under 1 €3.50; children €4.50; adults €6.50. Booking recommended.",
    openingHours: "Mon–Fri 10:00–18:00; holidays 10:00–16:00; weekends private events only.",
    amenities: ["cafe", "birthday-parties"],
    transit: [
      { station: "Waldfriedhof Solln", mode: "Bus", lines: ["135"] },
      { station: "Melchiorstraße", mode: "Bus", lines: ["135", "270"] },
    ],
    website: "https://www.mamaskindercafe.de/",
    sources: [
      { label: "Home", url: "https://mamaskindercafe.de/" },
      { label: "Booking & prices", url: "https://www.mamaskindercafe.de/anmeldung/" },
      { label: "Contact", url: "https://www.mamaskindercafe.de/contact-2/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:1362" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "cafe-pfefferminza",
    name: "Café Pfefferminza",
    category: "play-cafe",
    description:
      "Family café with a play corner (craft table and play kitchen), a weekly play afternoon for parents with toddlers and a monthly family meet-up.",
    address: "Soyerhofstraße 28, 81547 München",
    district: "Giesing",
    region: "Süd",
    priceNote: "No play fee stated. Monthly Familientreff €5 per participant.",
    openingHours: "Wed 14:00–18:00 (play afternoon), Thu–Fri 9:30–14:00, Sat–Sun 9:00–14:00.",
    amenities: ["cafe", "birthday-parties"],
    transit: [
      { station: "Mangfallplatz", mode: "U-Bahn", lines: ["U1"] },
      { station: "St.-Quirin-Platz", mode: "U-Bahn", lines: ["U1"] },
      { station: "Soyerhofstraße", mode: "Bus", lines: ["220", "E220"] },
    ],
    website: "https://cafe-pfefferminza.com/",
    sources: [
      { label: "Home", url: "https://cafe-pfefferminza.com/" },
      { label: "Contact", url: "https://cafe-pfefferminza.com/kontakt/" },
      { label: "Breakfast with kids", url: "https://cafe-pfefferminza.com/fruehstueck-mit-kindern-in-muenchen/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:1210" },
    ],
    lastChecked: CHECKED,
  },

  // ── Eltern-Kind-Zentren ────────────────────────────────────────────────
  {
    id: "muetterladen-giesing",
    name: "Mütterladen Giesing",
    category: "ekiz",
    description:
      "Family centre where parents and grandparents drop in with their children for breakfast, coffee, play and a chat, with a weekly open baby meeting, counselling and a second-hand bazaar.",
    address: "Rißbachstraße 12, 81539 München",
    district: "Giesing",
    region: "Süd",
    priceNote: "No entry fee stated; family-friendly café prices.",
    openingHours:
      "Open meeting Mon–Fri 9:00–11:30 and Mon 15:00–17:30; baby meeting Thu 15:00–17:30. Closed 24 Dec 2026 – 6 Jan 2027.",
    amenities: ["wheelchair-accessible"],
    transit: [
      { station: "Untersbergstraße", mode: "U-Bahn", lines: ["U2", "U7"], walkMinutes: 10 },
      { station: "Silberhornstraße", mode: "U-Bahn", lines: ["U2", "U7"], walkMinutes: 10 },
      { station: "Vallepstraße", mode: "Bus", lines: ["54", "153"], walkMinutes: 3 },
    ],
    website: "https://www.muetter.de",
    sources: [
      { label: "Open meeting", url: "https://www.muetter.de/angebote/offener-treff/" },
      { label: "Contact & directions", url: "https://www.muetter.de/kontakt/" },
      { label: "muenchen.de", url: "https://stadt.muenchen.de/service/info/mutterladen-giesing/1081419/" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "mvz-neuhausen",
    name: "Mütter-Väter-Zentrum Neuhausen",
    category: "ekiz",
    description:
      "Parent-run family centre with an open parent-child café and two play rooms with a slide and climbing course, an open baby café and free breastfeeding advice.",
    address: "Landshuter Allee 37, 80637 München",
    district: "Neuhausen-Nymphenburg",
    region: "West",
    ageMin: 0,
    ageMax: 6,
    ageNote: "For parents, grandparents and childminders with children up to about 6.",
    price: "free",
    priceNote: "Open café free. Baby café €2 for members, €5 for non-members.",
    openingHours:
      "Open café Mon–Fri 10:00–12:30 and Mon–Thu 15:00–17:30 (afternoons may be cancelled at short notice); baby café Tue and Thu 10:00–11:30.",
    amenities: ["cafe"],
    transit: [
      { station: "Rotkreuzplatz", mode: "U-Bahn", lines: ["U1", "U7"] },
      { station: "Rotkreuzplatz", mode: "Tram", lines: ["12"] },
      { station: "Schlörstraße", mode: "Bus", lines: ["53", "63", "153"] },
    ],
    website: "https://www.mvz-neuhausen.de",
    sources: [
      { label: "Weekly plan", url: "https://www.mvz-neuhausen.de/programm/wochenplan" },
      { label: "Contact", url: "https://www.mvz-neuhausen.de/kontakt" },
      { label: "muenchen.de", url: "https://stadt.muenchen.de/service/info/muttervaterzentrum-neuhausen-e-v/1081418/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:190" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "familienforum-sendling",
    name: "Internationales Familienforum Sendling",
    category: "ekiz",
    description:
      "Open family centre with a family café, play room, toddler group, multilingual parent-child groups and counselling. Free childcare while you're in the café.",
    address: "Plinganserstraße 26, 81369 München",
    district: "Sendling",
    region: "Süd",
    price: "free",
    priceNote: "Most offers free; no obligation to buy in the café.",
    openingHours: "Open café Mon–Thu 9:00–11:30 and 15:30–17:30.",
    amenities: ["cafe", "birthday-parties"],
    transit: [
      { station: "Harras", mode: "U-Bahn", lines: ["U6"] },
      { station: "Harras", mode: "S-Bahn", lines: ["S7"] },
      { station: "Margaretenplatz", mode: "Bus", lines: ["53", "132", "133", "153"] },
    ],
    website: "https://www.condrobs.de/einrichtungen/familienforum-sendling/",
    sources: [
      { label: "Condrobs", url: "https://www.condrobs.de/einrichtungen/familienforum-sendling/" },
      { label: "muenchen.de", url: "https://stadt.muenchen.de/service/info/internationales-muetterforum-muenchen-e-v/1081454/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:1130" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "familienzentrum-harthof",
    name: "Familienzentrum im Harthof",
    category: "ekiz",
    description:
      "Family centre with barrier-free rooms, a café area and children's room, and drop-in groups: a children's meeting with singing and crafts, a baby café and a family café.",
    address: "Kämpferstraße 10, 80937 München",
    district: "Milbertshofen-Am Hart",
    region: "Nord",
    ageMin: 0,
    ageMax: 6,
    ageNote: "Children's meeting for ages 0–6; baby café for 0–16 months.",
    priceNote: "No fees stated for open offers; no obligation to buy in the family café.",
    openingHours:
      "Children's meeting Tue and Fri 9:30–11:30; baby café Thu 10:30–12:00; family café Thu 15:00–17:00 and Fri 9:30–11:30.",
    amenities: ["cafe", "wheelchair-accessible", "parking"],
    transit: [
      { station: "Harthof", mode: "U-Bahn", lines: ["U2", "U8"] },
      { station: "Röblingweg", mode: "Bus", lines: ["171", "174"] },
    ],
    website: "https://www.etc-muenchen.de/projekte/sozialraum.html?view=article&id=440:familienzentrum-kaempferstrasse-10&catid=21",
    sources: [
      { label: "ETC e.V.", url: "https://www.etc-muenchen.de/projekte/sozialraum.html?view=article&id=440:familienzentrum-kaempferstrasse-10&catid=21" },
      { label: "muenchen.de", url: "https://stadt.muenchen.de/service/info/familienzentrum-im-harthof/1081423/" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09162:770" },
    ],
    lastChecked: CHECKED,
  },
  {
    id: "familienzentrum-haar",
    name: "Familienzentrum Haar",
    category: "ekiz",
    description:
      "Family centre with themed drop-in cafés and a play corner: a baby and pregnancy café, a café for under-3s, a romp café, a craft café and an international café.",
    address: "Salzgasse 2, 85540 Haar",
    district: "Haar",
    region: "Landkreis München",
    ageMin: 0,
    ageMax: 5,
    ageNote: "Cafés for different ages: babies, under-3s, 1–3-year-olds and kindergarten children.",
    priceNote: "No registration needed; flat price for tea and coffee; bring your own snacks.",
    openingHours:
      "Baby café Mon and Thu 9:00–11:00; under-3s café Tue and Fri 9:00–11:00; international café Wed 9:30–12:00; romp café Tue 15:30–17:30; craft café Thu 15:00–17:00.",
    amenities: ["cafe"],
    transit: [
      { station: "Haar", mode: "S-Bahn", lines: ["S4", "S6"] },
      { station: "Kirchenstraße", mode: "Bus", lines: ["X202"] },
      { station: "Bürgerhaus", mode: "Bus", lines: ["241", "242", "243"] },
    ],
    website: "https://www.nbh-haar.de/familienzentrum",
    sources: [
      { label: "Family centre", url: "https://www.nbh-haar.de/familienzentrum" },
      { label: "Open meetings", url: "https://www.nbh-haar.de/offene_treffs" },
      { label: "Landkreis München", url: "https://familienleben.landkreis-muenchen.de/einrichtungen/familienzentren-2257fce5-27d1-4be5-bcc3-9dc01ee42e71/familienzentrum-haar" },
      { label: "MVG", url: "https://www.mvg.de/api/bgw-pt/v3/lines/de:09184:2140" },
    ],
    lastChecked: CHECKED,
  },
];

export function getVenueById(id: string): Venue | undefined {
  return venues.find((v) => v.id === id);
}
