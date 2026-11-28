import bamboo from "@/assets/j-bamboo.jpg";
import cotton from "@/assets/j-cotton.jpg";
import home from "@/assets/j-home.jpg";

/** Journal posts, structured like WordPress posts: slug, excerpt, sections and SEO fields. */
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string; // ISO
  readMinutes: number;
  image: { src: string; alt: string };
  sections: { heading: string; paragraphs: string[]; subsections?: { heading: string; paragraphs: string[] }[] }[];
  relatedProducts: string[];
  seo: { title: string; description: string };
};

export const articles: Article[] = [
  {
    slug: "understanding-bamboo-as-a-home-material",
    title: "Understanding Bamboo as a Home Material",
    excerpt: "Where bamboo shines, where it needs care, and how to tell a solid bamboo piece from a woven bamboo fabric.",
    category: "Materials",
    author: "The EVERLOOM Team",
    date: "2026-10-14",
    readMinutes: 5,
    image: { src: bamboo, alt: "Sunlight filtering through a quiet green bamboo grove" },
    sections: [
      {
        heading: "Two very different bamboos",
        paragraphs: [
          "When you see 'bamboo' on a label, it can mean two quite different things. Solid bamboo — the kind used in a utensil, a bottle cap or a cutting board — is the plant itself, cut, dried and shaped. Bamboo fabric is something else: the plant's fibres are broken down and spun into a yarn, most often as viscose or lyocell.",
          "Both have their place in a home, but they behave differently and are worth understanding separately.",
        ],
      },
      {
        heading: "Solid bamboo in the kitchen",
        paragraphs: [
          "Solid bamboo is light, hard and has a fine, even grain. It's comfortable to hold and pleasant to use, which is why it works so well for utensils and caps.",
        ],
        subsections: [
          {
            heading: "Caring for it",
            paragraphs: [
              "Like any wood-like material, bamboo doesn't love long soaks or the dishwasher. Wash by hand, dry it straight away and rub in a little food-safe oil now and then to keep it from drying out.",
            ],
          },
        ],
      },
      {
        heading: "Bamboo fabric in the bedroom",
        paragraphs: [
          "Bamboo lyocell is smooth with a gentle sheen and tends to feel cool to the touch. Many people find it comfortable in warm climates. It is more delicate than a sturdy cotton percale, so cool washes and gentle drying help it last.",
          "If you'd like to know exactly what you're buying, look at the fibre description rather than the word 'bamboo' alone — 'bamboo lyocell' or 'bamboo viscose' tells you how the yarn was made.",
        ],
      },
    ],
    relatedProducts: ["bamboo-bed-sheets", "bamboo-utensil-set", "bamboo-pillowcases"],
    seo: {
      title: "Understanding Bamboo as a Home Material | EVERLOOM Journal",
      description: "Solid bamboo versus bamboo fabric: how each is made, where they work best in the home and how to care for them.",
    },
  },
  {
    slug: "why-organic-cotton-matters",
    title: "Why Organic Cotton Matters",
    excerpt: "What the word 'organic' means for cotton, and what it changes about the towels and textiles you use every day.",
    category: "Materials",
    author: "The EVERLOOM Team",
    date: "2026-09-22",
    readMinutes: 4,
    image: { src: cotton, alt: "Soft white cotton bolls on dried stems in a ceramic vase" },
    sections: [
      {
        heading: "What 'organic' refers to",
        paragraphs: [
          "Organic cotton is grown under farming standards that restrict synthetic pesticides and fertilisers and don't permit genetically modified seed. The term describes how the plant is grown, rather than how soft the finished towel feels.",
        ],
      },
      {
        heading: "How to read a label",
        paragraphs: [
          "Look for a specific fibre content, such as '100% organic cotton'. A blend may contain only a portion of organic fibre. Independent certification schemes exist for organic textiles; when a product carries one, the certificate should be verifiable with the certifying body.",
        ],
        subsections: [
          {
            heading: "Weight and weave",
            paragraphs: [
              "For towels, the weight in grams per square metre (gsm) gives a sense of thickness. Around 500–700 gsm feels plush while still drying in reasonable time.",
            ],
          },
        ],
      },
      {
        heading: "Making cotton last",
        paragraphs: [
          "The most considered textile is the one you keep using. Washing at sensible temperatures, skipping fabric softener on towels and line drying when you can all help cotton stay soft and absorbent for years.",
        ],
      },
    ],
    relatedProducts: ["organic-cotton-bath-towels", "organic-cotton-throw", "organic-cotton-tote"],
    seo: {
      title: "Why Organic Cotton Matters | EVERLOOM Journal",
      description: "What organic cotton means, how to read a textile label, and simple care habits that help cotton towels and throws last.",
    },
  },
  {
    slug: "creating-a-more-thoughtful-everyday-home",
    title: "Creating a More Thoughtful Everyday Home",
    excerpt: "A gentle approach to buying less, choosing better and making the things you already own feel at home.",
    category: "Living",
    author: "The EVERLOOM Team",
    date: "2026-11-05",
    readMinutes: 6,
    image: { src: home, alt: "Calm living room with a linen sofa, oak side table and ceramic cup in afternoon light" },
    sections: [
      {
        heading: "Start with what you reach for",
        paragraphs: [
          "Before buying anything new, notice which objects you use every day. The towel you always grab, the mug that's always out. These daily things shape how a home feels far more than the occasional statement piece.",
        ],
      },
      {
        heading: "Replace slowly",
        paragraphs: [
          "When something wears out, replace it with care rather than in a rush. A slower pace leaves room to choose natural materials, check the size and think about how it will sit with what you already have.",
        ],
        subsections: [
          {
            heading: "A simple question",
            paragraphs: ["Ask: will I still want to use this in five years? If the answer is a clear yes, it's probably worth bringing home."],
          },
        ],
      },
      {
        heading: "Make room for rituals",
        paragraphs: [
          "A folded throw on a chair, a cloth hung by the sink, a bottle filled before you leave. Small, repeated rituals turn ordinary objects into the quiet rhythm of a home.",
        ],
      },
    ],
    relatedProducts: ["organic-cotton-throw", "bamboo-kitchen-cloths", "bamboo-water-bottle"],
    seo: {
      title: "Creating a More Thoughtful Everyday Home | EVERLOOM Journal",
      description: "A gentle guide to buying less, replacing slowly and building small daily rituals around natural, well-made essentials.",
    },
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
