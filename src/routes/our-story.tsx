import { createFileRoute, Link } from "@tanstack/react-router";
import towels from "@/assets/images/everloom_towels_1795862981377.jpg";
import { pageMeta } from "@/data/site";

export const Route = createFileRoute("/our-story")({
  head: () => ({ meta: pageMeta("Our Story | EVERLOOM", "Why EVERLOOM was created: natural materials, thoughtful everyday essentials and a more considered way to buy for the home.") }),
  component: Story,
});

function Story() {
  return (
    <main>
      <section className="mx-auto max-w-3xl px-5 py-20 text-center"><p className="eyebrow">Our Story</p><h1 className="mt-3 text-5xl md:text-6xl">Fewer things, chosen with care</h1></section>
      <img src={towels} alt="Stack of ivory organic cotton towels on marble in soft sunlight" className="mx-auto aspect-[3/2] w-full max-w-6xl object-cover" />
      <article className="mx-auto max-w-2xl space-y-10 px-5 py-20 leading-relaxed">
        <section><h2 className="text-3xl">Why we started</h2><p className="mt-3">EVERLOOM began with a simple frustration: the everyday things in our homes — towels, sheets, cloths — were often made to be replaced rather than kept. We wanted a small, edited range of essentials that feel good to use and are worth looking after.</p></section>
        <section><h2 className="text-3xl">Natural materials first</h2><p className="mt-3">We work mainly with bamboo and organic cotton. Each has its own character: bamboo lyocell is smooth and cool, solid bamboo is light and hard-wearing, and organic cotton is soft, absorbent and familiar.</p></section>
        <section><h2 className="text-3xl">Thoughtful everyday essentials</h2><p className="mt-3">We'd rather offer eight things done well than eighty done quickly. Every product comes with honest material notes and care guidance, so it can stay in use for years.</p></section>
        <section><h2 className="text-3xl">A more considered way to buy</h2><p className="mt-3">We encourage buying when something is needed, replacing slowly and caring for what you own. If that means you buy less from us, that's fine.</p></section>
        <Link to="/shop" className="inline-block bg-primary px-6 py-3 text-sm text-primary-foreground">Shop the collection</Link>
      </article>
    </main>
  );
}
