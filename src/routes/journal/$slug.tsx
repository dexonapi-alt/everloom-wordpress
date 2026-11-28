import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { formatDate, getArticle } from "@/data/articles";
import { getProduct } from "@/data/products";
import { pageMeta } from "@/data/site";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) return { meta: [{ title: "Article not found | EVERLOOM" }, { name: "robots", content: "noindex" }] };
    return { meta: [...pageMeta(a.seo.title, a.seo.description, "article"), { property: "article:published_time", content: a.date }, { name: "author", content: a.author }] };
  },
  notFoundComponent: () => <main className="px-5 py-24 text-center"><h1 className="text-4xl">Article not found</h1><Link to="/journal" className="mt-6 inline-block underline">Back to journal</Link></main>,
  errorComponent: () => <main className="px-5 py-24 text-center"><h1 className="text-4xl">Something went wrong</h1></main>,
  component: ArticlePage,
});

function ArticlePage() {
  const { article: a } = Route.useLoaderData();
  const related = a.relatedProducts.map(getProduct).filter((p) => p !== undefined);
  return (
    <main>
      <article className="mx-auto max-w-3xl px-5 py-16">
        <Link to="/journal" className="eyebrow">← Journal</Link>
        <h1 className="mt-4 text-5xl leading-tight">{a.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">{a.author} · <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMinutes} min read</p>
        <img src={a.image.src} alt={a.image.alt} className="mt-10 aspect-[3/2] w-full object-cover" />
        <p className="mt-10 font-serif text-2xl leading-snug">{a.excerpt}</p>
        {a.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-3xl">{s.heading}</h2>
            {s.paragraphs.map((p, i) => <p key={i} className="mt-4 leading-relaxed">{p}</p>)}
            {s.subsections?.map((ss) => (
              <div key={ss.heading} className="mt-6"><h3 className="text-2xl">{ss.heading}</h3>{ss.paragraphs.map((p, i) => <p key={i} className="mt-3 leading-relaxed">{p}</p>)}</div>
            ))}
          </section>
        ))}
      </article>
      <section className="mx-auto max-w-7xl px-5 md:px-8"><h2 className="text-3xl">Shop the story</h2>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>
    </main>
  );
}
