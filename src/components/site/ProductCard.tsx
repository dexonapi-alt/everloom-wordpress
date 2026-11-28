import { Link } from "@tanstack/react-router";
import { formatPrice, getCategory, type Product } from "@/data/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const img = product.images[0];
  return (
    <article className="group">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block">
        <div className="aspect-[4/5] overflow-hidden bg-muted">
          {img && (
            <img
              src={img.src}
              alt={img.alt}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-xl leading-tight">{product.name}</h3>
          <span className="shrink-0 text-sm">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{getCategory(product.category)?.name} · {product.material}</p>
      </Link>
    </article>
  );
}
