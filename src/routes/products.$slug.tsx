import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "@/components/site/ProductCard";
import { formatPrice, getCategory, getProduct, relatedProducts, variantPrice } from "@/data/products";
import { pageMeta } from "@/data/site";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Product not found | EVERLOOM" }, { name: "robots", content: "noindex" }] };
    return {
      meta: pageMeta(p.seo.title, p.seo.description, "product"),
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.seo.description, material: p.material, brand: { "@type": "Brand", name: "EVERLOOM" }, offers: { "@type": "Offer", priceCurrency: "PHP", price: p.price, availability: "https://schema.org/InStock" } }) }],
    };
  },
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center"><h1 className="text-4xl">Product not found</h1><Link to="/shop" className="mt-6 inline-block underline">Back to shop</Link></main>
  ),
  errorComponent: () => <main className="px-5 py-24 text-center"><h1 className="text-4xl">Something went wrong</h1></main>,
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [sel, setSel] = useState<Record<string, string>>(() => Object.fromEntries(product.attributes.map((a) => [a.name, a.options[0]?.label ?? ""])));
  const [qty, setQty] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);
  const price = variantPrice(product, sel);
  const main = product.images[imgIdx] ?? product.images[0];
  const variant = product.attributes.map((a) => sel[a.name]).filter(Boolean).join(" / ");
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground"><Link to="/shop">Shop</Link> / <Link to="/shop" search={{ category: product.category }}>{getCategory(product.category)?.name}</Link> / {product.name}</nav>
      <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            {main && <img src={main.src} alt={main.alt} className={`h-full w-full object-cover ${main.crop ? "scale-[1.8] object-[60%_60%]" : ""}`} />}
          </div>
          <div className="mt-3 flex gap-3">
            {product.images.map((im, i) => (
              <button key={i} onClick={() => setImgIdx(i)} aria-label={`Show image ${i + 1}`} className={`h-24 w-20 overflow-hidden border ${i === imgIdx ? "border-primary" : "border-transparent"}`}>
                <img src={im.src} alt="" className={`h-full w-full object-cover ${im.crop ? "scale-[1.8]" : ""}`} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">{getCategory(product.category)?.name}</p>
          <h1 className="mt-2 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-xl">{formatPrice(price)}</p>
          <p className="mt-5 text-muted-foreground">{product.shortDescription}</p>
          {product.attributes.map((a) => (
            <fieldset key={a.name} className="mt-6">
              <legend className="mb-2 text-sm">{a.name}: <span className="text-muted-foreground">{sel[a.name]}</span></legend>
              <div className="flex flex-wrap gap-2">
                {a.options.map((o) => (
                  <button key={o.label} onClick={() => setSel((s) => ({ ...s, [a.name]: o.label }))} aria-pressed={sel[a.name] === o.label} className={`border px-4 py-2 text-sm ${sel[a.name] === o.label ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{o.label}</button>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="mt-8 flex gap-3">
            <div className="inline-flex items-center border border-border">
              <button aria-label="Decrease quantity" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-3 w-3" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button aria-label="Increase quantity" className="p-3" onClick={() => setQty((q) => Math.min(99, q + 1))}><Plus className="h-3 w-3" /></button>
            </div>
            <button onClick={() => add({ slug: product.slug, name: product.name, image: product.images[0]?.src ?? "", variant, unitPrice: price }, qty)} className="flex-1 bg-primary py-3 text-sm tracking-wide text-primary-foreground hover:opacity-90">Add to cart</button>
          </div>
          <div className="mt-10 space-y-4 text-sm leading-relaxed">{product.description.map((d, i) => <p key={i}>{d}</p>)}</div>
          <h2 className="mt-8 text-2xl">Material</h2><p className="mt-2 text-sm">{product.material}</p>
          <h2 className="mt-6 text-2xl">Details</h2><ul className="mt-2 list-disc pl-5 text-sm">{product.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <h2 className="mt-6 text-2xl">Care</h2><ul className="mt-2 list-disc pl-5 text-sm">{product.care.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
      <section className="mt-24"><h2 className="text-3xl">You may also like</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">{relatedProducts(product).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
    </main>
  );
}
