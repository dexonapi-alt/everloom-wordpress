import { Link } from "@tanstack/react-router";
import { categories } from "@/data/products";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-serif text-2xl tracking-[0.28em]">EVERLOOM</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">{site.tagline}</p>
        </div>
        <div>
          <h2 className="eyebrow mb-4">Shop</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop">All products</Link></li>
            {categories.map((c) => (
              <li key={c.slug}><Link to="/shop" search={{ category: c.slug }}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4">EVERLOOM</h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/journal">Journal</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4">Get in touch</h2>
          <address className="space-y-2 text-sm not-italic">
            <p><a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a></p>
            <p className="text-muted-foreground">{site.hours}</p>
            <p className="text-muted-foreground">{site.location}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        © 2026 EVERLOOM · A portfolio demo storefront. Prices are illustrative and no real orders are processed.
      </div>
    </footer>
  );
}
