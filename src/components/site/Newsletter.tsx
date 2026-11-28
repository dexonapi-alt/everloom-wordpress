import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  return (
    <section className="bg-primary text-primary-foreground" aria-labelledby="newsletter-heading">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="eyebrow text-primary-foreground/70">The EVERLOOM letter</p>
        <h2 id="newsletter-heading" className="mt-3 text-4xl md:text-5xl">Notes for a considered home</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-primary-foreground/80">
          Occasional letters on natural materials, care guides and new arrivals. No more than once a month.
        </p>
        {state === "done" ? (
          <p className="mt-8 font-serif text-2xl" role="status">Thank you — you're on the list.</p>
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "done" : "error");
            }}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input
              id="nl-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 border border-primary-foreground/40 bg-transparent px-4 py-3 text-sm placeholder:text-primary-foreground/60 outline-hidden focus:border-primary-foreground"
            />
            <button className="bg-primary-foreground px-6 py-3 text-sm tracking-wide text-primary">Subscribe</button>
          </form>
        )}
        {state === "error" && <p className="mt-3 text-sm" role="alert">Please enter a valid email address.</p>}
        <p className="mt-4 text-[0.7rem] text-primary-foreground/60">Demo form — no emails are stored or sent.</p>
      </div>
    </section>
  );
}
