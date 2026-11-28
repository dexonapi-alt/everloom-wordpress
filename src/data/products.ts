import towels from "@/assets/p-towels.jpg";
import sheets from "@/assets/p-sheets.jpg";
import cloths from "@/assets/p-cloths.jpg";
import tote from "@/assets/p-tote.jpg";
import pillowcases from "@/assets/p-pillowcases.jpg";
import throwImg from "@/assets/p-throw.jpg";
import bottle from "@/assets/p-bottle.jpg";
import utensils from "@/assets/p-utensils.jpg";

/**
 * Product catalog, structured like a WooCommerce export: one entry per product,
 * with categories, variable attributes and per-product SEO fields.
 * Prices are illustrative portfolio-demo prices in Philippine pesos.
 */
export type CategorySlug = "bedding" | "bath" | "kitchen" | "on-the-go" | "living";

export const categories: { slug: CategorySlug; name: string; description: string }[] = [
  { slug: "bedding", name: "Bedding", description: "Bamboo sheets and pillowcases for cooler, calmer nights." },
  { slug: "bath", name: "Bath", description: "Organic cotton towels with a soft, absorbent loop." },
  { slug: "kitchen", name: "Kitchen", description: "Reusable cloths and utensils for everyday cooking." },
  { slug: "living", name: "Living", description: "Throws and textiles for slower evenings at home." },
  { slug: "on-the-go", name: "On the Go", description: "Carry-alls and refillables for days out." },
];

export type VariantOption = { label: string; priceDelta?: number };
export type Attribute = { name: string; options: VariantOption[] };
export type GalleryImage = { src: string; alt: string; crop?: "detail" };

export type Product = {
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  price: number;
  material: string;
  shortDescription: string;
  description: string[];
  details: string[];
  care: string[];
  attributes: Attribute[];
  images: GalleryImage[];
  featured: boolean;
  addedOrder: number;
  seo: { title: string; description: string };
};

const g = (src: string, alt: string, detailAlt: string): GalleryImage[] => [
  { src, alt },
  { src, alt: detailAlt, crop: "detail" },
];

export const products: Product[] = [
  {
    slug: "organic-cotton-bath-towels",
    sku: "EVL-BTH-001",
    name: "Organic Cotton Bath Towels",
    category: "bath",
    price: 890,
    material: "100% organic cotton terry, 600 gsm",
    shortDescription: "A dense, thirsty terry loop that softens with every wash.",
    description: [
      "Our bath towels are woven from long-staple organic cotton into a 600 gsm terry — heavy enough to feel generous, light enough to dry on a line by afternoon.",
      "Each towel is finished with a flat-woven dobby border and left undyed or tinted in quiet, earthy tones, so a mismatched stack still looks considered.",
    ],
    details: ["Bath towel: 70 × 140 cm", "Hand towel: 50 × 90 cm", "Double-stitched hems", "Hanging loop on the short edge"],
    care: ["Machine wash warm with like colours", "Skip fabric softener to keep absorbency", "Tumble dry low or line dry"],
    attributes: [
      { name: "Colour", options: [{ label: "Oat" }, { label: "Sage" }, { label: "Undyed" }] },
      { name: "Size", options: [{ label: "Bath towel" }, { label: "Hand towel", priceDelta: -300 }] },
    ],
    images: g(towels, "Stack of folded oat and sage organic cotton bath towels on an oak stool", "Close detail of the organic cotton terry loop and woven border"),
    featured: true,
    addedOrder: 3,
    seo: {
      title: "Organic Cotton Bath Towels | EVERLOOM",
      description: "Heavy 600 gsm organic cotton bath towels in oat, sage and undyed. Absorbent, quick to line dry and softer with every wash.",
    },
  },
  {
    slug: "bamboo-bed-sheets",
    sku: "EVL-BED-001",
    name: "Bamboo Bed Sheets",
    category: "bedding",
    price: 2490,
    material: "Bamboo lyocell, 300 thread-count sateen",
    shortDescription: "Cool to the touch, with a soft sateen drape.",
    description: [
      "Made from bamboo lyocell woven into a smooth sateen, these sheets feel cool when you first slip in and stay breathable through warm, humid nights.",
      "The set includes a fitted sheet with a deep, fully elasticated pocket and a flat sheet with a wide hem. Pair with our bamboo pillowcases for a complete bed.",
    ],
    details: ["Set: 1 fitted sheet + 1 flat sheet", "Fitted pocket depth: 38 cm", "Sateen weave with a soft sheen", "Pillowcases sold separately"],
    care: ["Machine wash cold on a gentle cycle", "Use a mild liquid detergent", "Line dry or tumble dry on low", "Remove promptly to reduce creasing"],
    attributes: [
      { name: "Size", options: [{ label: "Single", priceDelta: -600 }, { label: "Queen" }, { label: "King", priceDelta: 500 }] },
      { name: "Colour", options: [{ label: "Chalk" }, { label: "Sage" }, { label: "Stone" }] },
    ],
    images: g(sheets, "Bed made with soft white bamboo sateen sheets in morning light", "Close detail of bamboo sateen sheet with a soft sheen"),
    featured: true,
    addedOrder: 8,
    seo: {
      title: "Bamboo Bed Sheets — Cool Sateen Sheet Set | EVERLOOM",
      description: "Breathable bamboo lyocell sateen sheet set with a deep fitted pocket. Available in single, queen and king in chalk, sage and stone.",
    },
  },
  {
    slug: "bamboo-kitchen-cloths",
    sku: "EVL-KIT-001",
    name: "Bamboo Kitchen Cloths",
    category: "kitchen",
    price: 490,
    material: "Bamboo and cotton blend waffle weave",
    shortDescription: "A set of three hard-working cloths to replace paper towels.",
    description: [
      "A waffle weave of bamboo and cotton gives these cloths a quick-drying, slightly textured surface that lifts crumbs and spills without scratching.",
      "Use one for dishes, one for counters and one for hands. They wash well and keep going long after a roll of paper would have run out.",
    ],
    details: ["Set of 3 cloths", "Each cloth: 30 × 30 cm", "Waffle texture for scrubbing", "Corner loop for hanging"],
    care: ["Machine wash hot", "Avoid bleach", "Line dry or tumble dry low"],
    attributes: [{ name: "Set", options: [{ label: "Cream / Sage / Charcoal" }, { label: "All cream" }] }],
    images: g(cloths, "Three folded bamboo kitchen cloths in cream, sage and charcoal on a wooden board", "Close detail of the bamboo waffle-weave texture"),
    featured: false,
    addedOrder: 5,
    seo: {
      title: "Bamboo Kitchen Cloths, Set of 3 | EVERLOOM",
      description: "Reusable bamboo and cotton waffle kitchen cloths. Quick-drying, gently textured and made to replace disposable paper towels.",
    },
  },
  {
    slug: "organic-cotton-tote",
    sku: "EVL-OTG-001",
    name: "Organic Cotton Tote",
    category: "on-the-go",
    price: 590,
    material: "12 oz organic cotton canvas",
    shortDescription: "An unbranded, roomy canvas carry-all for markets and errands.",
    description: [
      "Cut from a sturdy 12 oz organic cotton canvas, this tote is made for the weekly market run — wide enough for a bunch of greens, strong enough for a few bottles.",
      "There's no logo, just a clean shape, reinforced handles and a small inside pocket for keys.",
    ],
    details: ["38 × 42 cm with 10 cm gusset", "Handle drop: 28 cm", "Inside slip pocket", "Reinforced stitching at stress points"],
    care: ["Spot clean where possible", "Machine wash cold, inside out", "Line dry and press while damp"],
    attributes: [{ name: "Colour", options: [{ label: "Natural" }, { label: "Forest" }] }],
    images: g(tote, "Natural organic cotton canvas tote bag hanging on a wooden peg", "Close detail of the organic cotton canvas weave and handle stitching"),
    featured: true,
    addedOrder: 2,
    seo: {
      title: "Organic Cotton Canvas Tote Bag | EVERLOOM",
      description: "Unbranded 12 oz organic cotton canvas tote with reinforced handles and an inside pocket. A sturdy everyday market bag.",
    },
  },
  {
    slug: "bamboo-pillowcases",
    sku: "EVL-BED-002",
    name: "Bamboo Pillowcases",
    category: "bedding",
    price: 990,
    material: "Bamboo lyocell sateen",
    shortDescription: "A smooth pair that's gentle on hair and skin.",
    description: [
      "Cut from the same bamboo lyocell sateen as our sheets, these pillowcases have a silky, low-friction surface that feels cool against your cheek.",
      "An envelope closure keeps pillows neatly tucked in — no zips, no buttons.",
    ],
    details: ["Sold as a pair", "Standard: 50 × 75 cm", "King: 50 × 90 cm", "Envelope closure"],
    care: ["Machine wash cold on a gentle cycle", "Line dry or tumble dry on low", "Iron on a low setting if needed"],
    attributes: [
      { name: "Size", options: [{ label: "Standard" }, { label: "King", priceDelta: 200 }] },
      { name: "Colour", options: [{ label: "Sage" }, { label: "Chalk" }, { label: "Stone" }] },
    ],
    images: g(pillowcases, "Two sage green bamboo pillowcases on plump pillows", "Close detail of sage bamboo sateen pillowcase fabric"),
    featured: false,
    addedOrder: 7,
    seo: {
      title: "Bamboo Pillowcases, Set of 2 | EVERLOOM",
      description: "Smooth bamboo lyocell sateen pillowcases with an envelope closure. Sold as a pair in standard and king sizes.",
    },
  },
  {
    slug: "organic-cotton-throw",
    sku: "EVL-LIV-001",
    name: "Organic Cotton Throw",
    category: "living",
    price: 1290,
    material: "100% organic cotton, chunky woven",
    shortDescription: "A textured, fringed throw for the sofa or the foot of the bed.",
    description: [
      "Woven on a slow loom from thick organic cotton yarn, this throw has a raised, nubby texture and a hand-knotted fringe at each end.",
      "It's warm without being heavy — the kind of blanket you reach for on a rainy afternoon and leave folded over the arm of a chair the rest of the time.",
    ],
    details: ["130 × 170 cm", "Hand-knotted fringe", "Textured basket weave", "Weight: approx. 1.1 kg"],
    care: ["Machine wash cold on a gentle cycle", "Lay flat or line dry", "Do not tumble dry"],
    attributes: [{ name: "Colour", options: [{ label: "Oatmeal" }, { label: "Sage" }] }],
    images: g(throwImg, "Oatmeal organic cotton throw with fringe draped over a linen armchair", "Close detail of the woven organic cotton texture and fringe"),
    featured: true,
    addedOrder: 6,
    seo: {
      title: "Organic Cotton Throw Blanket | EVERLOOM",
      description: "Chunky woven organic cotton throw with a hand-knotted fringe. Warm, textured and light enough for year-round use.",
    },
  },
  {
    slug: "bamboo-water-bottle",
    sku: "EVL-OTG-002",
    name: "Bamboo Water Bottle",
    category: "on-the-go",
    price: 690,
    material: "Double-walled stainless steel with bamboo cap",
    shortDescription: "Keeps water cold through a long, hot day.",
    description: [
      "A double-walled stainless steel bottle finished in a soft matte coat and topped with a natural bamboo cap that feels warm in the hand.",
      "It keeps drinks cold for hours and fits most car cup holders and bag side pockets.",
    ],
    details: ["Capacity: 500 ml", "Double-walled vacuum insulation", "Leak-resistant screw cap", "Food-grade stainless steel interior"],
    care: ["Hand wash only", "Wipe the bamboo cap dry after washing", "Not dishwasher or microwave safe"],
    attributes: [{ name: "Colour", options: [{ label: "Cream" }, { label: "Forest" }] }],
    images: g(bottle, "Cream stainless steel water bottle with a natural bamboo cap on linen", "Close detail of the bamboo cap and matte bottle finish"),
    featured: false,
    addedOrder: 4,
    seo: {
      title: "Insulated Bamboo Water Bottle, 500 ml | EVERLOOM",
      description: "500 ml double-walled stainless steel water bottle with a natural bamboo cap. Keeps drinks cold for hours.",
    },
  },
  {
    slug: "bamboo-utensil-set",
    sku: "EVL-KIT-002",
    name: "Bamboo Utensil Set",
    category: "kitchen",
    price: 390,
    material: "Bamboo utensils, organic cotton pouch",
    shortDescription: "A lightweight travel cutlery set in a roll-up pouch.",
    description: [
      "Fork, knife, spoon and a pair of chopsticks, shaped from smooth bamboo and tucked into a roll-up organic cotton pouch.",
      "Keep one in your work bag and another in the car so you're never stuck with single-use cutlery.",
    ],
    details: ["Includes fork, knife, spoon, chopsticks", "Utensil length: approx. 19 cm", "Roll-up pouch with tie closure", "Lightweight for travel"],
    care: ["Hand wash in warm, soapy water", "Dry thoroughly before storing", "Rub with food-safe oil occasionally"],
    attributes: [],
    images: g(utensils, "Bamboo fork, knife, spoon and chopsticks on a rolled cotton pouch", "Close detail of smooth bamboo utensil grain"),
    featured: false,
    addedOrder: 1,
    seo: {
      title: "Bamboo Travel Utensil Set | EVERLOOM",
      description: "Reusable bamboo fork, knife, spoon and chopsticks in a roll-up organic cotton pouch. Lightweight travel cutlery.",
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export function variantPrice(product: Product, selection: Record<string, string>) {
  let price = product.price;
  for (const attr of product.attributes) {
    const opt = attr.options.find((o) => o.label === selection[attr.name]);
    price += opt?.priceDelta ?? 0;
  }
  return price;
}

export function relatedProducts(product: Product, count = 4) {
  const same = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const rest = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  return [...same, ...rest].slice(0, count);
}

export const formatPrice = (n: number) => `₱${n.toLocaleString("en-PH")}`;

export type SortKey = "featured" | "price-asc" | "price-desc" | "newest" | "name";
export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A–Z" },
];

export function filterAndSort(list: Product[], opts: { category?: string; q?: string; sort: SortKey }) {
  const q = opts.q?.trim().toLowerCase();
  const out = list.filter(
    (p) =>
      (!opts.category || p.category === opts.category) &&
      (!q || `${p.name} ${p.material} ${p.shortDescription}`.toLowerCase().includes(q)),
  );
  const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
    featured: (a, b) => Number(b.featured) - Number(a.featured),
    newest: (a, b) => b.addedOrder - a.addedOrder,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return [...out].sort(sorters[opts.sort]);
}
