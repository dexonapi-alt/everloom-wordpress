import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export function CartDrawer() {
  const { items, open, setOpen, setQuantity, remove, subtotal } = useCart();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetTitle className="font-serif text-3xl">Your cart</SheetTitle>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
            <p className="font-serif text-2xl">Your cart is empty</p>
            <p className="max-w-xs text-sm text-muted-foreground">Start with something you'll reach for every day.</p>
            <Link to="/shop" onClick={() => setOpen(false)} className="mt-2 bg-primary px-6 py-3 text-sm tracking-wide text-primary-foreground">
              Shop the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="-mx-2 flex-1 divide-y divide-border overflow-y-auto px-2">
              {items.map((i) => (
                <li key={i.key} className="grid grid-cols-[72px_minmax(0,1fr)_auto] gap-4 py-5">
                  <img src={i.image} alt={i.name} className="h-24 w-[72px] object-cover" />
                  <div className="min-w-0">
                    <Link to="/products/$slug" params={{ slug: i.slug }} onClick={() => setOpen(false)} className="font-serif text-lg leading-tight">
                      {i.name}
                    </Link>
                    {i.variant && <p className="mt-1 text-xs text-muted-foreground">{i.variant}</p>}
                    <div className="mt-3 inline-flex items-center border border-border">
                      <button aria-label={`Decrease quantity of ${i.name}`} className="p-2" onClick={() => setQuantity(i.key, i.quantity - 1)}>
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-7 text-center text-sm" aria-label="Quantity">{i.quantity}</span>
                      <button aria-label={`Increase quantity of ${i.name}`} className="p-2" onClick={() => setQuantity(i.key, i.quantity + 1)}>
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-sm">{formatPrice(i.unitPrice * i.quantity)}</span>
                    <button onClick={() => remove(i.key)} className="text-xs text-muted-foreground underline underline-offset-4">
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-5">
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span data-testid="cart-subtotal">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Shipping calculated at checkout.</p>
              <button
                onClick={() => toast("This is a portfolio demo", { description: "Checkout is disabled and no orders are processed." })}
                className="mt-5 w-full bg-primary py-3.5 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
              >
                Checkout
              </button>
              <p className="mt-3 text-center text-[0.7rem] text-muted-foreground">Demo store — no payment is taken.</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
