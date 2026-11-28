import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { pageMeta, site } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: pageMeta("Contact Us | EVERLOOM", "Questions about an order, a product or care? Get in touch with the EVERLOOM team.") }),
  component: Contact,
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "General question", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const field = "mt-1 w-full border border-input bg-card px-3 py-2.5 outline-hidden focus:border-primary";
  return (
    <main className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1fr_1.4fr] md:px-8">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 text-5xl">We'd love to hear from you</h1>
        <p className="mt-4 text-muted-foreground">Questions about a product, sizing or care — send us a note and we'll reply within two working days.</p>
        <dl className="mt-8 space-y-4 text-sm">
          <div><dt className="eyebrow">Email</dt><dd><a href={`mailto:${site.email}`} className="underline">{site.email}</a></dd></div>
          <div><dt className="eyebrow">Hours</dt><dd>{site.hours}</dd></div>
          <div><dt className="eyebrow">Location</dt><dd>{site.location}</dd></div>
        </dl>
      </div>
      {sent ? (
        <div role="status" className="border border-border bg-card p-10"><h2 className="text-3xl">Thank you, {form.name.split(" ")[0]}</h2><p className="mt-3 text-muted-foreground">Your message has been received. This is a demo form, so nothing was actually sent.</p></div>
      ) : (
        <form noValidate className="space-y-5" onSubmit={(e) => {
          e.preventDefault();
          const er: Errors = {};
          if (!form.name.trim()) er.name = "Please enter your name.";
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Please enter a valid email address.";
          if (form.message.trim().length < 10) er.message = "Please write at least 10 characters.";
          setErrors(er);
          if (Object.keys(er).length === 0) setSent(true);
        }}>
          <label className="block text-sm">Name<input className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />{errors.name && <span className="text-xs text-destructive">{errors.name}</span>}</label>
          <label className="block text-sm">Email<input type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />{errors.email && <span className="text-xs text-destructive">{errors.email}</span>}</label>
          <label className="block text-sm">Subject<select className={field} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}><option>General question</option><option>Product question</option><option>Order support</option></select></label>
          <label className="block text-sm">Message<textarea rows={6} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />{errors.message && <span className="text-xs text-destructive">{errors.message}</span>}</label>
          <button className="bg-primary px-8 py-3 text-sm text-primary-foreground">Send message</button>
        </form>
      )}
    </main>
  );
}
