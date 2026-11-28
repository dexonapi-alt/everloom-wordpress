/** Site-wide settings, the equivalent of WordPress menus and general settings. */
export const site = {
  name: "EVERLOOM",
  tagline: "Everyday essentials, made more thoughtfully.",
  email: "hello@everloom.example",
  hours: "Monday to Friday, 9:00–17:00 (PHT)",
  location: "Online store based in Manila, Philippines",
};

export const mainNav = [
  { to: "/shop", label: "Shop" },
  { to: "/our-story", label: "Our Story" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
] as const;

/** Builds a route head() with unique title, description and Open Graph tags. */
export function pageMeta(title: string, description: string, type: "website" | "article" | "product" = "website") {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type === "product" ? "website" : type },
    { property: "og:site_name", content: site.name },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}
