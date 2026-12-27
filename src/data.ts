export const navItems = [
  { id: "vision", label: "Vision" },
  { id: "housing", label: "Housing & Care" },
  { id: "village", label: "Village Design" },
  { id: "corridor", label: "Corridor" },
  { id: "orchard", label: "Orchard" },
  { id: "business", label: "Business Square" },
  { id: "syclone", label: "Syclone Muzik" },
  { id: "contact", label: "Contact" },
] as const;

export type PlantCategory = "natives" | "orchard" | "crops";

export type Plant = {
  name: string;
  latin: string;
  category: PlantCategory;
  role: string;
  note: string;
};

export const plantCategories: { id: "all" | PlantCategory; label: string }[] = [
  { id: "all", label: "All plantings" },
  { id: "natives", label: "Desert natives & windbreaks" },
  { id: "orchard", label: "Citrus & orchard fruits" },
  { id: "crops", label: "Garden crops" },
];

export const plants: Plant[] = [
  {
    name: "Mesquite",
    latin: "Prosopis",
    category: "natives",
    role: "Canopy & windbreak",
    note: "Deep-rooted desert canopy that cools courtyards, holds soil, and gives the village a living edge against wind.",
  },
  {
    name: "Pine",
    latin: "Pinus",
    category: "natives",
    role: "Shelter belt",
    note: "Evergreen structure for higher and cooler reaches of the corridor, planted as a calm windbreak rather than a formal hedge.",
  },
  {
    name: "Juniper",
    latin: "Juniperus",
    category: "natives",
    role: "Drought evergreen",
    note: "Hardy evergreen massing that frames paths, softens walls, and keeps the grounds green through dry seasons.",
  },
  {
    name: "Joshua Tree",
    latin: "Yucca brevifolia",
    category: "natives",
    role: "Protected native presence",
    note: "The Mojave signature. Honored as a protected landscape presence, never treated as a harvest crop.",
  },
  {
    name: "Lemon",
    latin: "Citrus limon",
    category: "orchard",
    role: "Courtyard citrus",
    note: "Bright courtyard fruit for kitchen use, shade, and the everyday scent of a working garden village.",
  },
  {
    name: "Key Lime",
    latin: "Citrus aurantiifolia",
    category: "orchard",
    role: "Warm-pocket citrus",
    note: "A smaller citrus held in the warmest garden pockets, tended for kitchen, juice bar, and neighborhood tables.",
  },
  {
    name: "Peach",
    latin: "Prunus persica",
    category: "orchard",
    role: "Seasonal stone fruit",
    note: "Summer orchard fruit that marks the garden calendar and supplies the village kitchen in season.",
  },
  {
    name: "Plum",
    latin: "Prunus domestica",
    category: "orchard",
    role: "Orchard row",
    note: "A dependable orchard row for fresh fruit, preserves, and shared harvest days among residents.",
  },
  {
    name: "Apricot",
    latin: "Prunus armeniaca",
    category: "orchard",
    role: "Early stone fruit",
    note: "Early-season fruit suited to warm days and cool nights, a classic desert-orchard companion.",
  },
  {
    name: "Pomegranate",
    latin: "Punica granatum",
    category: "orchard",
    role: "Hedge & fruit",
    note: "Ornamental and useful: a flowering hedge that also yields fruit for the table and the juice bar.",
  },
  {
    name: "Date Palm",
    latin: "Phoenix dactylifera",
    category: "orchard",
    role: "Oasis vertical",
    note: "The vertical accent of a desert oasis, giving height, shade, and a sense of arrival along the village walk.",
  },
  {
    name: "Jujube (Juju Berry)",
    latin: "Ziziphus jujuba",
    category: "orchard",
    role: "Heat-hardy fruit",
    note: "A heat-hardy fruit tree chosen for desert summers, listed in the masterplan as Juju Berry.",
  },
  {
    name: "Pepper",
    latin: "Capsicum",
    category: "crops",
    role: "Kitchen garden",
    note: "A staple raised-bed crop for household cooking, neighborhood dining, and the teaching garden.",
  },
  {
    name: "Seasonal raised-bed produce",
    latin: "Garden rotation",
    category: "crops",
    role: "Personal beds",
    note: "Rotating vegetables and herbs in personal raised beds, tended by residents through the growing year.",
  },
];

export type Town = {
  name: string;
  state: "California" | "Nevada";
  corridor: string;
  note: string;
};

export const californiaTowns: Town[] = [
  {
    name: "Lake Tahoe",
    state: "California",
    corridor: "Sierra crest",
    note: "The northern Sierra reach of the vision, where mountain communities meet the long road south toward the desert.",
  },
  {
    name: "Bishop",
    state: "California",
    corridor: "Owens Valley · US-395",
    note: "An Owens Valley town on the eastern Sierra highway, a natural rest and service point between mountains and basin.",
  },
  {
    name: "Bakersfield",
    state: "California",
    corridor: "Kern County hub",
    note: "A southern valley hub with regional services, a practical anchor for housing, care, and corridor commerce.",
  },
  {
    name: "Tehachapi",
    state: "California",
    corridor: "Mountain pass",
    note: "The pass community between the San Joaquin Valley and the Mojave, linking cooler high country to desert towns.",
  },
  {
    name: "Mojave",
    state: "California",
    corridor: "Highway & rail junction",
    note: "A desert junction where highways meet, suited to village housing and travel-corridor hospitality.",
  },
  {
    name: "California City (Cal City)",
    state: "California",
    corridor: "High desert",
    note: "A high-desert city with room to plan neighborhood-scale housing rather than distant institutional campuses.",
  },
  {
    name: "Boron",
    state: "California",
    corridor: "Desert highway town",
    note: "A small desert town on the highway corridor, where land and local need can meet a village model.",
  },
  {
    name: "Lake Los Angeles",
    state: "California",
    corridor: "Antelope Valley",
    note: "An Antelope Valley community where affordable land and unmet housing needs sit close to greater Los Angeles.",
  },
  {
    name: "Littlerock",
    state: "California",
    corridor: "Antelope Valley",
    note: "A high-desert community along the valley floor, a candidate for garden housing and local services.",
  },
  {
    name: "Pearblossom",
    state: "California",
    corridor: "Pearblossom Highway",
    note: "A rural Antelope Valley stop with highway access and the quiet scale a tiny-village campus needs.",
  },
  {
    name: "Hesperia",
    state: "California",
    corridor: "Victor Valley",
    note: "A Victor Valley city on the desert edge of the Inland Empire, close to families seeking stable housing.",
  },
  {
    name: "Barstow",
    state: "California",
    corridor: "Mojave crossroads",
    note: "A Mojave crossroads where rail, highway, and traveler services already concentrate.",
  },
  {
    name: "Baker",
    state: "California",
    corridor: "I-15 desert stop",
    note: "A classic desert travel stop, where hospitality and care can serve both residents and the road.",
  },
  {
    name: "Tecopa",
    state: "California",
    corridor: "Amargosa desert",
    note: "A remote Amargosa community where dignified housing and in-home care are especially scarce.",
  },
  {
    name: "Shoshone",
    state: "California",
    corridor: "Amargosa gateway",
    note: "A small gateway town on the eastern California desert, quiet enough for a garden-village setting.",
  },
];

export const nevadaTowns: Town[] = [
  {
    name: "Goldfield",
    state: "Nevada",
    corridor: "Historic mining town",
    note: "A historic Nevada town with a main-street scale that suits civic anchors and small hospitality.",
  },
  {
    name: "Manhattan",
    state: "Nevada",
    corridor: "Nye County",
    note: "A small Nye County community where rural housing and everyday services remain thin.",
  },
  {
    name: "Mizpah",
    state: "Nevada",
    corridor: "Tonopah locality",
    note: "A historic locality beside Tonopah, held in the masterplan as part of the central Nevada cluster.",
  },
  {
    name: "Tonopah",
    state: "Nevada",
    corridor: "Central Nevada hub",
    note: "The central Nevada hub of this corridor, with highway reach and a clear need for housing and care.",
  },
  {
    name: "Beatty",
    state: "Nevada",
    corridor: "Desert gateway",
    note: "A desert gateway town where travel routes, lodging, and underserved local needs already meet.",
  },
];

export const contacts = [
  {
    label: "Ikeda LLC",
    email: "ikedallc@yahoo.com",
    detail: "Primary partnership desk for housing, care, and village planning.",
  },
  {
    label: "Ikeda's Garden",
    email: "iikedasgarden@gmail.com",
    detail: "Garden, orchard, and community-grounds correspondence.",
  },
  {
    label: "Ikeda Claree",
    email: "Ikedaclaree78@gmail.com",
    detail: "Direct correspondence with Ikeda on the village vision.",
  },
];
