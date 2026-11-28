import { createFileRoute, Link } from "@tanstack/react-router";
import bedroom from "@/assets/images/everloom_bedroom_1795862980675.jpg";
import towels from "@/assets/images/everloom_towels_1795862981377.jpg";
import { ProductCard } from "@/components/site/ProductCard";
import { Newsletter } from "@/components/site/Newsletter";
import { articles } from "@/data/articles";
import { products } from "@/data/products";
import { pageMeta } from "@/data/site";
import { ArticleCard } from "./journal/index";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("EVERLOOM — Bamboo & Organic Cotton Home Essentials", "Thoughtfully chosen bamboo and organic cotton essentials for the bedroom, bath and kitchen. Everyday essentials, made more thoughtfully.") }),
  component: Index,
});

const values = [
  { t: "Natural materials", d: "Bamboo and organic cotton, chosen for how they feel and how they wear." },
  { t: "Made to be kept", d: "Simple designs and honest care notes so each piece lasts." },
  { t: "A small, edited range", d: "Fewer products, each one considered for everyday use." },
];

function Index() {
  return (
    <main>
      <section className="relative">
        <img src={bedroom} alt="Sunlit bedroom with sage bedding, a cream throw and natural wood furniture" fetchPriority="high" className="h-[78vh] min-h-[520px] w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-foreground/55 via-foreground/20 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl items-center px-5 md:px-8">
          <div className="fade-up max-w-lg text-primary-foreground">
            <p className="eyebrow text-primary-foreground/80">Bamboo & organic cotton</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-7xl">Bring nature into your everyday.</h1>
            <p className="mt-5 text-base text-primary-foreground/90">Thoughtfully chosen essentials made with natural materials, designed for a more considered home.</p>
            <Link to="/shop" className="mt-8 inline-block bg-primary-foreground px-8 py-3.5 text-sm tracking-wide text-primary">Shop Collection</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="flex items-end justify-between"><div><p className="eyebrow">The collection</p><h2 className="mt-2 text-4xl md:text-5xl">Everyday favourites</h2></div><Link to="/shop" className="text-sm underline underline-offset-4">View all</Link></div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">{products.filter((p) => p.featured).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-3 md:px-8">
          {values.map((v) => <div key={v.t}><h3 className="text-2xl">{v.t}</h3><p className="mt-2 text-sm text-muted-foreground">{v.d}</p></div>)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-8">
        <img src={towels} alt="Ivory organic cotton towels stacked on marble beside a bar of soap" loading="lazy" className="aspect-[3/2] w-full object-cover" />
        <div>
          <p className="eyebrow">Natural materials</p>
          <h2 className="mt-3 text-4xl md:text-5xl">Soft by nature, made to last</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">Organic cotton terry that softens with each wash. Bamboo lyocell that stays cool on warm nights. We choose materials for how they feel on day one and on day one thousand.</p>
          <div className="mt-8 flex gap-6 text-sm"><Link to="/our-story" className="underline underline-offset-4">Read our story</Link><Link to="/journal/$slug" params={{ slug: "why-organic-cotton-matters" }} className="underline underline-offset-4">Why organic cotton</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <div className="flex items-end justify-between"><div><p className="eyebrow">Journal</p><h2 className="mt-2 text-4xl md:text-5xl">From the journal</h2></div><Link to="/journal" className="text-sm underline underline-offset-4">All articles</Link></div>
        <div className="mt-10 grid gap-10 md:grid-cols-3">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
      </section>

      <Newsletter />
    </main>
  );
}
