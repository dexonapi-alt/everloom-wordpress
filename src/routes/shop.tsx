import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, filterAndSort, products, sortOptions, type SortKey } from "@/data/products";
import { pageMeta } from "@/data/site";

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): { category?: string; sort?: string; q?: string } => {
    const out: { category?: string; sort?: string; q?: string } = {};
    if (typeof s["category"] === "string") out.category = s["category"];
    if (typeof s["sort"] === "string") out.sort = s["sort"];
    if (typeof s["q"] === "string") out.q = s["q"];
    return out;
  },
  head: () => ({ meta: pageMeta("Shop Bamboo & Organic Cotton Essentials | EVERLOOM", "Browse bamboo bedding, organic cotton towels, kitchen cloths and everyday natural essentials from EVERLOOM.") }),
  component: Shop,
});

function Shop() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const sort = (sortOptions.some((o) => o.value === search.sort) ? search.sort : "featured") as SortKey;
  const list = filterAndSort(products, { ...(search.category ? { category: search.category } : {}), ...(search.q ? { q: search.q } : {}), sort });
  const active = categories.find((c) => c.slug === search.category);
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 md:px-8">
      <p className="eyebrow">Shop</p>
      <h1 className="mt-2 text-5xl md:text-6xl">{active ? active.name : "All essentials"}</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{active ? active.description : "Bamboo and organic cotton essentials for every room."}</p>
      {search.q && <p className="mt-2 text-sm">Results for “{search.q}” · <Link to="/shop" className="underline">Clear</Link></p>}
      <div className="mt-10 flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          <Link to="/shop" search={(p) => ({ ...p, category: undefined })} className={`border px-3 py-1.5 text-sm ${!active ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>All</Link>
          {categories.map((c) => (
            <Link key={c.slug} to="/shop" search={(p) => ({ ...p, category: c.slug })} className={`border px-3 py-1.5 text-sm ${active?.slug === c.slug ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c.name}</Link>
          ))}
        </nav>
        <label className="flex items-center gap-2 text-sm">
          Sort by
          <select value={sort} onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, sort: e.target.value }) })} className="border border-border bg-background px-2 py-1.5">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{list.length} products</p>
      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
        {list.map((p, i) => <ProductCard key={p.slug} product={p} priority={i < 4} />)}
      </div>
      {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No products found.</p>}
    </main>
  );
}
