import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { mainNav } from "@/data/site";
import { filterAndSort, formatPrice, products } from "@/data/products";
import { useCart } from "@/lib/cart";

export function Header() {
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const results = q.trim() ? filterAndSort(products, { q, sort: "featured" }).slice(0, 5) : [];

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[0.72rem] tracking-[0.14em] uppercase text-primary-foreground">
        Natural materials, thoughtfully chosen · Portfolio demo store
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8">
          <div className="flex items-center gap-6">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <button className="md:hidden" aria-label="Open menu">
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-background">
                <SheetTitle className="font-serif text-2xl tracking-[0.2em]">EVERLOOM</SheetTitle>
                <nav className="mt-8 flex flex-col gap-5" aria-label="Mobile">
                  {mainNav.map((n) => (
                    <Link key={n.to} to={n.to} onClick={() => setMenuOpen(false)} className="font-serif text-2xl">
                      {n.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Main">
              {mainNav.map((n) => (
                <Link key={n.to} to={n.to} className="text-foreground/80 transition-colors hover:text-foreground" activeProps={{ className: "text-foreground underline underline-offset-8 decoration-sage" }}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link to="/" className="font-serif text-2xl tracking-[0.28em] md:text-[1.7rem]" aria-label="EVERLOOM home">
            EVERLOOM
          </Link>
          <div className="flex items-center justify-end gap-4">
            <button aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </button>
            <button aria-label={`Open cart, ${count} items`} onClick={() => setOpen(true)} className="relative">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.6rem] text-primary-foreground">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="bg-background sm:max-w-lg">
          <DialogTitle className="font-serif text-2xl">Search the shop</DialogTitle>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              void navigate({ to: "/shop", search: { q } });
            }}
            className="flex items-center gap-2 border-b border-foreground/30 pb-2"
          >
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “bamboo” or “towel”"
              aria-label="Search products"
              className="w-full bg-transparent py-1 outline-hidden"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search">
                <X className="h-4 w-4" />
              </button>
            )}
          </form>
          <ul className="divide-y divide-border">
            {results.map((p) => (
              <li key={p.slug}>
                <Link to="/products/$slug" params={{ slug: p.slug }} onClick={() => setSearchOpen(false)} className="flex items-center gap-3 py-3">
                  <img src={p.images[0]?.src} alt="" className="h-14 w-11 object-cover" />
                  <span className="flex-1">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
            {q.trim() && results.length === 0 && <li className="py-3 text-sm text-muted-foreground">No products match “{q}”.</li>}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
