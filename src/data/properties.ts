export type Property = {
  slug: string;
  name: string;
  location: string;
  neighborhood: string;
  price: string;
  configuration: string;
  images: string[];
  mapUrl: string;
  description: string;
  titleTag?: string;
  metaDescription?: string;
  comingSoon?: boolean;
};

const imageAssets = import.meta.glob("../../images/*/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

// Returns every image in a folder, sorted by filename (1, 2, 3...).
// Never throws, so a naming mismatch can't blank the page.
const photosIn = (folder: string): string[] =>
  Object.keys(imageAssets)
    .filter((path) => path.includes(`/images/${folder}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => imageAssets[path]);

export const properties: Property[] = [
  {
    slug: "maple",
    name: "Maple",
    location: "Hulimavu",
    neighborhood: "Hulimavu, Bangalore",
    price: "₹18,000",
    configuration: "1 BHK",
    images: photosIn("Maple"),
    mapUrl: "https://maps.app.goo.gl/2t2TL3GUFwxsRkNc9?g_st=aw",
    description:
      "A thoughtfully furnished home in Hulimavu, designed for comfortable, hassle-free everyday living.",
  },
  {
    slug: "marvel",
    name: "Marvel",
    location: "Bangalore",
    neighborhood: "Coming soon, Bangalore",
    price: "To Be Announced",
    configuration: "1 BHK, 1 RK",
    images: photosIn("Marvel"),
    mapUrl: "",
    description: "A new Orville Stays home is coming soon.",
    comingSoon: true,
  },
  {
    slug: "hexora",
    name: "Hexora",
    location: "Tejaswini Nagar",
    neighborhood: "Tejaswini Nagar, Bangalore",
    price: "₹17,000",
    configuration: "1 BHK, 2 BHK",
    images: photosIn("Hexora"),
    mapUrl: "https://maps.app.goo.gl/o978mepEg2zL2dxF6?g_st=aw",
    description:
      "A fully furnished 1 BHK and 2 BHK home in Tejaswini Nagar, ready for comfortable everyday living.",
  },
  {
    slug: "pacific",
    name: "Pacific",
    location: "Bilekahalli",
    neighborhood: "Bilekahalli, Bangalore",
    price: "₹23,000",
    configuration: "1 BHK",
    images: photosIn("Pacific"),
    mapUrl: "https://maps.app.goo.gl/KXwd8rKop2kfJvfKA?g_st=aw",
    description:
      "A fully furnished 1 BHK home in Bilekahalli, designed for a comfortable and convenient stay.",
  },
  {
    slug: "shakthi-paradise",
    name: "Shakthi Paradise",
    location: "BTS Layout",
    neighborhood: "BTS Layout, Bangalore",
    price: "₹15,500",
    configuration: "1 BHK",
    images: photosIn("Shakthi Paradise"),
    mapUrl: "https://share.google/kkNG0MplbQwGBWRKB",
    description:
      "A welcoming furnished home in BTS Layout with the essentials in place for a smooth move-in.",
  },
  {
    slug: "topaz",
    name: "Topaz",
    location: "BTS Layout",
    neighborhood: "BTS Layout, Bangalore",
    price: "₹14,000–₹15,000",
    configuration: "1 BHK",
    images: photosIn("Topaz"),
    mapUrl: "https://maps.app.goo.gl/5wycwr4hFNRGLPEv7?g_st=aw",
    description:
      "A practical, furnished apartment in BTS Layout with flexible monthly pricing for your stay.",
  },
  {
    slug: "aurora",
    name: "Aurora",
    location: "Bilekahalli",
    neighborhood: "Bilekahalli, Bangalore",
    price: "₹17,500",
    configuration: "1 BHK",
    images: photosIn("Aura"),
    mapUrl: "https://maps.app.goo.gl/qb24o37j9CdBYy9bA?g_st=aw",
    description:
      "A premium, fully furnished home in Bilekahalli with a comfortable layout and convenient access around Bangalore.",
  },
  {
    slug: "pentagon",
    name: "Pentagon",
    location: "Akshayanagar",
    neighborhood: "Akshayanagar, Bangalore",
    price: "₹17,500",
    configuration: "1 BHK",
    images: photosIn("Pentagon"),
    mapUrl: "https://maps.app.goo.gl/i9p8gi9tA6v5PMKL6?g_st=aw",
    description:
      "A ready-to-move-in furnished apartment in Akshayanagar, with the comfort and convenience of a managed home.",
  },
  {
    slug: "delta",
    name: "Delta",
    location: "Bilekahalli",
    neighborhood: "BTM 2nd Stage, Bangalore",
    price: "₹16,500",
    configuration: "1 BHK",
    images: photosIn("Delta"),
    mapUrl: "https://maps.app.goo.gl/GfHdE9cE81q1tNH16?g_st=aw",
    description:
      "A thoughtfully furnished 1 BHK home in Bangalore, designed for comfortable, hassle-free everyday living.",
  },
];

const propertyTable: Record<string, { price: string; configuration: string }> = {
  "shakthi-paradise": { price: "16000", configuration: "1 BHK, 1 RK" },
  topaz: { price: "14500", configuration: "1 BHK" },
  aurora: { price: "17500", configuration: "1 BHK, 1 RK" },
  pentagon: { price: "17500", configuration: "1 BHK" },
  maple: { price: "18000", configuration: "1 BHK" },
  delta: { price: "16500", configuration: "1 BHK" },
  hexora: { price: "17500", configuration: "1 BHK, 2 BHK" },
  pacific: { price: "25000", configuration: "1 BHK, 1 RK" },
  marvel: { price: "To Be Announced", configuration: "1 BHK, 1 RK" },
};

properties.forEach((property) => Object.assign(property, propertyTable[property.slug]));

Object.assign(properties.find((property) => property.slug === "shakthi-paradise")!, {
  titleTag: "Shakthi, Furnished 1BHK and 1RK in Arekere | Orville Stays",
  metaDescription: "Fully furnished 1BHK and 1RK homes in Arekere with high-speed Wi-Fi, bike parking and a property manager. Quick access to BTM and HSR Layout.",
  description: "Shakthi offers fully furnished 1BHK and 1RK homes in BTS Layout, Arekere, made for working professionals who want a good home without stretching the budget. Each home comes ready with high-speed Wi-Fi and everything you need for daily living and working from home. A property manager looks after the building, and there’s parking for your bike. Bannerghatta Road is a few minutes away, with quick access to BTM Layout and HSR Layout for the daily commute. You pay one month’s rent as deposit and no brokerage.",
});

const seoDetails: Record<string, { titleTag: string; metaDescription: string; description: string }> = {
  topaz: {
    titleTag: "Topaz, Affordable Furnished 1BHK in Arekere | Orville Stays",
    metaDescription: "A compact, fully furnished 1BHK in Arekere with high-speed Wi-Fi and bike parking. One of the most economical ways to live on your own near BTM and HSR.",
    description: "Topaz is a compact, fully furnished 1BHK in BTS Layout, Arekere, and one of the most economical ways to have a place of your own near Bannerghatta Road. The home is set up for everyday living and working, with high-speed Wi-Fi ready from day one. A property manager handles upkeep, and bike parking is included. BTM Layout and HSR Layout are a short ride away, which makes Topaz a practical choice for working professionals who want their own space at a sensible rent.",
  },
  aurora: {
    titleTag: "Aurora, Furnished 1BHK near IIM Bangalore | Orville Stays",
    metaDescription: "Fully furnished 1BHK and 1RK homes in a quiet residential area, walking distance from IIM Bangalore. Easy access to JP Nagar, BTM, HSR and Koramangala.",
    description: "Aurora offers fully furnished 1BHK and 1RK homes in a quiet, fully residential neighbourhood off Bannerghatta Road, within walking distance of IIM Bangalore. Each home has a dedicated work desk, a queen-size bed, a modular kitchen, high-speed Wi-Fi and full power backup. A property manager looks after the building, and bike parking is included. JP Nagar, BTM Layout, HSR Layout and Koramangala are all within easy reach, so the commute stays short wherever you work. You pay one month’s rent as deposit and no brokerage.",
  },
  pentagon: {
    titleTag: "Pentagon, Spacious Furnished 1BHK in Akshayanagar | Orville",
    metaDescription: "A spacious, premium furnished 1BHK in Akshayanagar next to DLF New Town, with high-speed Wi-Fi and bike parking. Limited units, high demand.",
    description: "Pentagon is one of Orville’s most spacious homes: a premium, fully furnished 1BHK in Akshayanagar with room to actually spread out. It comes with high-speed Wi-Fi for work, bike parking, and a property manager who looks after the building. DLF New Town is right next door, and HSR Layout and BTM Layout are an easy drive away. Pentagon has only a few units and they’re in high demand, so book a visit early if it’s on your list.",
  },
  maple: {
    titleTag: "Maple, Premium Furnished 1BHK in Hulimavu | Orville Stays",
    metaDescription: "A premium, fully furnished 1BHK in a peaceful part of Hulimavu near Royal Meenakshi Mall, with Wi-Fi, a lift and building security.",
    description: "Maple is a premium, fully furnished 1BHK in a peaceful part of Hulimavu, a few minutes from Royal Meenakshi Mall on Bannerghatta Road. The building has a lift and security, and every home comes with Wi-Fi and a full set of furnishings, so there’s nothing to buy before you move in. It suits anyone who wants a calm place to come home to, with Bannerghatta Road’s shops and restaurants close by. You pay one month’s rent as deposit and no brokerage.",
  },
  delta: {
    titleTag: "Delta, Furnished 1BHK with Car Parking, Bilekahalli | Orville",
    metaDescription: "A fully furnished 1BHK with a balcony and car parking near Nexus Vega City Mall. Well ventilated, with a dedicated building manager.",
    description: "Delta is a fully furnished 1BHK with its own balcony and car parking, close to Nexus Vega City Mall in Bilekahalli. The homes are bright and well ventilated, and a dedicated building manager takes care of the property day to day. BTM 2nd Stage, Bommanahalli and HSR Layout are all close by, which makes Delta a good base for anyone working across South Bangalore. You pay one month’s rent as deposit and no brokerage.",
  },
  pacific: {
    titleTag: "Pacific, Premium 1BHK and 1RK in BTM Layout | Orville Stays",
    metaDescription: "Ultra-premium furnished 1BHK and 1RK homes in BTM Layout, built for office commuters. Close to Koramangala, HSR and Bommanahalli. Limited car parking.",
    description: "Pacific is Orville’s most premium address: ultra-premium, fully furnished 1BHK and 1RK homes in BTM Layout, for people who spend their days at the office and want something better to come home to. Koramangala, HSR Layout and Bommanahalli are all a short commute away. Each home comes ready with premium furnishings and high-speed Wi-Fi, and a limited number of car parking spaces are available, so ask when you enquire. You pay one month’s rent as deposit and no brokerage.",
  },
  hexora: {
    titleTag: "Hexora, Furnished 1BHK and 2BHK in Hulimavu | Orville Stays",
    metaDescription: "Fully furnished 1BHK and 2BHK homes in a quiet gated area in Hulimavu, with a security guard and a work-from-home setup. Near the Pink Line metro.",
    description: "Hexora offers fully furnished 1BHK and 2BHK homes inside a gated, fully residential area in Hulimavu. It’s a peaceful, quiet setting with a security guard on duty, and every home is set up for working from home, with high-speed Wi-Fi and a proper desk. The Pink Line metro station is close by, so getting across the city is easy on the days you do need to go in. You pay one month’s rent as deposit and no brokerage.",
  },
};

for (const property of properties) {
  const details = seoDetails[property.slug];
  if (details) Object.assign(property, details);
}
