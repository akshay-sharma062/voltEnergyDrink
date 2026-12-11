export type FlavourId = "original" | "berry" | "tropic" | "zero";

export interface FlavourSpec {
  volume: string;
  flavour: string;
  ingredients: string;
  nutrition: string;
  caffeine: string;
  packaging: string;
}

export interface FlavourVariant {
  id: FlavourId;
  name: string;
  shortName: string;
  flavour: string;
  colourName: string;
  accentHex: string;
  secondaryHex: string;
  canBaseHex: string;
  canSurfaceHex: string;
  isMetallicBase?: boolean;
  tagline: string;
  description: string;
  atmosphere: string;
  studioImage: string;
  ingredientsList: string[];
  defaultSpecs: FlavourSpec;
}

export const FLAVOURS: Record<FlavourId, FlavourVariant> = {
  original: {
    id: "original",
    name: "VOLT ORIGINAL",
    shortName: "ORIGINAL",
    flavour: "Electric Citrus",
    colourName: "Electric Lime",
    accentHex: "#B5FF32",
    secondaryHex: "#6EEB00",
    canBaseHex: "#080A0B",
    canSurfaceHex: "#121619",
    tagline: "HIGH-VOLTAGE CITRUS SURGE.",
    description:
      "Crisp zesty lime collides with razor-sharp carbonation for a clean, relentless surge built for late nights and peak output.",
    atmosphere: "Green energy, citrus slices, lime particles.",
    studioImage: "/images/volt-original-studio.jpg",
    ingredientsList: ["Electric Lime Zest", "Sparkling Water", "Citrus Essence", "Crushed Ice"],
    defaultSpecs: {
      volume: "355 ml / 12 fl oz (Sample)",
      flavour: "Electric Citrus (Sample)",
      ingredients: "Carbonated Water, Citric Acid, Natural Citrus Flavouring, Botanical Extracts (Unverified Placeholder)",
      nutrition: "Energy: 45 kcal | Sugars: 9g | Sodium: 30mg (Unverified Sample)",
      caffeine: "140 mg per can (Unverified Placeholder)",
      packaging: "100% Recyclable Brushed Aluminium Can (Sample)",
    },
  },
  berry: {
    id: "berry",
    name: "VOLT BERRY",
    shortName: "BERRY",
    flavour: "Blue Raspberry",
    colourName: "Electric Blue",
    accentHex: "#32BFFF",
    secondaryHex: "#0077FF",
    canBaseHex: "#090D12",
    canSurfaceHex: "#111924",
    tagline: "SUB-ZERO BERRY VELOCITY.",
    description:
      "Wild blue raspberry and chilled dark berry notes suspended in ultra-fine frost carbonation for an icy, electric finish.",
    atmosphere: "Blue liquid splashes, berries, ice.",
    studioImage: "/images/volt-berry-studio.jpg",
    ingredientsList: ["Blue Raspberry", "Dark Blackberry", "Glacial Ice", "Micro-Bubbles"],
    defaultSpecs: {
      volume: "355 ml / 12 fl oz (Sample)",
      flavour: "Blue Raspberry (Sample)",
      ingredients: "Carbonated Water, Natural Berry Flavouring, Malic Acid, Botanical Extracts (Unverified Placeholder)",
      nutrition: "Energy: 40 kcal | Sugars: 8g | Sodium: 25mg (Unverified Sample)",
      caffeine: "140 mg per can (Unverified Placeholder)",
      packaging: "100% Recyclable Matte Charcoal Aluminium Can (Sample)",
    },
  },
  tropic: {
    id: "tropic",
    name: "VOLT TROPIC",
    shortName: "TROPIC",
    flavour: "Tropical Orange",
    colourName: "Neon Orange",
    accentHex: "#FF6B28",
    secondaryHex: "#FF3B00",
    canBaseHex: "#0D0907",
    canSurfaceHex: "#1B120E",
    tagline: "SOLAR CITRUS IGNITION.",
    description:
      "Sun-charged blood orange and tropical nectar cut with sparkling acidity to deliver a bold, high-contrast rush.",
    atmosphere: "Orange juice splashes, tropical fruits.",
    studioImage: "/images/volt-tropic-studio.jpg",
    ingredientsList: ["Blood Orange", "Tropical Nectar", "Citrus Mist", "Sparkling Fizz"],
    defaultSpecs: {
      volume: "355 ml / 12 fl oz (Sample)",
      flavour: "Tropical Orange (Sample)",
      ingredients: "Carbonated Water, Orange Peel Extract, Tropical Flavouring, Citric Acid (Unverified Placeholder)",
      nutrition: "Energy: 50 kcal | Sugars: 10g | Sodium: 30mg (Unverified Sample)",
      caffeine: "140 mg per can (Unverified Placeholder)",
      packaging: "100% Recyclable Matte Obsidian Aluminium Can (Sample)",
    },
  },
  zero: {
    id: "zero",
    name: "VOLT ZERO",
    shortName: "ZERO",
    flavour: "Zero Sugar Citrus",
    colourName: "Silver & Lime",
    accentHex: "#B5FF32",
    secondaryHex: "#E2E8F0",
    canBaseHex: "#C7CDD4",
    canSurfaceHex: "#AEB6BF",
    isMetallicBase: true,
    tagline: "PURE CHROME. ZERO SUGAR.",
    description:
      "Brushed silver minimalism meets razor-clean lime zest. Zero sugar, maximum clarity, engineered for relentless focus.",
    atmosphere: "Metallic silver, crisp ice, lime lighting.",
    studioImage: "/images/volt-zero-studio.jpg",
    ingredientsList: ["Crisp Lime Peel", "Silver Frost", "Zero Sugar Base", "Pure Carbonation"],
    defaultSpecs: {
      volume: "355 ml / 12 fl oz (Sample)",
      flavour: "Zero Sugar Citrus (Sample)",
      ingredients: "Carbonated Water, Natural Lime Essence, Citric Acid, Zero-Calorie Sweetener Blend (Unverified Placeholder)",
      nutrition: "Energy: 0 kcal | Sugars: 0g | Sodium: 20mg (Unverified Sample)",
      caffeine: "140 mg per can (Unverified Placeholder)",
      packaging: "100% Recyclable Brushed Silver Aluminium Can (Sample)",
    },
  },
};

export const FLAVOUR_LIST: FlavourVariant[] = [
  FLAVOURS.original,
  FLAVOURS.berry,
  FLAVOURS.tropic,
  FLAVOURS.zero,
];

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  accent: string;
  angle: string;
  flavourId?: FlavourId;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "orig-studio",
    title: "VOLT ORIGINAL // STUDIO",
    subtitle: "Electric Citrus & Lime Splash",
    image: "/images/volt-original-studio.jpg",
    accent: "#B5FF32",
    angle: "HERO 45°",
    flavourId: "original",
  },
  {
    id: "berry-studio",
    title: "VOLT BERRY // FROST",
    subtitle: "Blue Raspberry & Glacial Ice",
    image: "/images/volt-berry-studio.jpg",
    accent: "#32BFFF",
    angle: "FRONT IMPACT",
    flavourId: "berry",
  },
  {
    id: "tropic-studio",
    title: "VOLT TROPIC // IGNITION",
    subtitle: "Tropical Orange & Citrus Mist",
    image: "/images/volt-tropic-studio.jpg",
    accent: "#FF6B28",
    angle: "LOW ANGLE",
    flavourId: "tropic",
  },
  {
    id: "zero-studio",
    title: "VOLT ZERO // CHROME",
    subtitle: "Brushed Silver & Lime Frost",
    image: "/images/volt-zero-studio.jpg",
    accent: "#B5FF32",
    angle: "METALLIC PROFILE",
    flavourId: "zero",
  },
  {
    id: "macro-droplets",
    title: "CONDENSATION // MACRO",
    subtitle: "Sub-Zero Aluminium Texture",
    image: "/images/volt-macro-droplets.jpg",
    accent: "#B5FF32",
    angle: "EXTREME MACRO",
  },
  {
    id: "pour-splash",
    title: "KINETIC POUR // 1000 FPS",
    subtitle: "High-Speed Liquid Dynamics",
    image: "/images/volt-pour-splash.jpg",
    accent: "#32BFFF",
    angle: "MOTION CAPTURE",
  },
];

