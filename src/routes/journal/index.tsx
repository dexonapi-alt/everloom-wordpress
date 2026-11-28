import { createFileRoute, Link } from "@tanstack/react-router";
import { articles, formatDate } from "@/data/articles";
import { pageMeta } from "@/data/site";

export const Route = createFileRoute("/journal/")({
  head: () => ({ meta: pageMeta("Sustainability Journal | EVERLOOM", "Notes on bamboo, organic cotton and building a more thoughtful everyday home, from the EVERLOOM journal.") }),
  component: Journal,
});

export function ArticleCard({ a }: { a: (typeof articles)[number] }) {
  return (
    <article>
      <Link to="/journal/$slug" params={{ slug: a.slug }} className="group block">
        <div className="aspect-[3/2] overflow-hidden bg-muted"><img src={a.image.src} alt={a.image.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></div>
        <p className="eyebrow mt-4">{a.category} · {a.readMinutes} min read</p>
        <h3 className="mt-2 text-2xl leading-tight">{a.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{a.excerpt}</p>
        <p className="mt-2 text-xs text-muted-foreground"><time dateTime={a.date}>{formatDate(a.date)}</time></p>
      </Link>
    </article>
  );
}

function Journal() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <p className="eyebrow">Journal</p>
      <h1 className="mt-2 text-5xl md:text-6xl">Sustainability Journal</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">Material guides and gentle ideas for everyday living.</p>
      <div className="mt-12 grid gap-10 md:grid-cols-3">{articles.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </main>
  );
}
