import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Header } from "@/components/layout";
import { Banner, Logo } from "@/components/media";
import { QuotePill } from "@/components/quote";
import { bannerSrc, divisionCount, findDivision, isGroup, slugify, type Block, type Section } from "@/data/catalog";

export const Route = createFileRoute("/$company/$division")({
  loader: ({ params }) => { const r = findDivision(params.company, params.division); if (!r) throw notFound(); return { title: r.division.title, company: r.company.name }; },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.title} – ${loaderData.company} | Hindustan Agencies` : "Unavailable | Hindustan Agencies";
    const d = loaderData ? `${loaderData.company} ${loaderData.title} stocked in Guntur. Call for stock and quotes.` : "";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: DivisionPage,
});

const count = (n: number) => `${n} item${n === 1 ? "" : "s"}`;

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 md:grid-cols-2">
      {items.map((p) => <li key={p} className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-sm">{p}<QuotePill product={p} /></li>)}
    </ul>
  );
}

function DivisionPage() {
  const { company: cs, division: ds } = Route.useParams();
  const { company, division } = findDivision(cs, ds)!;
  const [q, setQ] = useState("");
  const blocks = useMemo<Block[]>(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return division.blocks;
    const f = (s: Section) => ({ ...s, items: s.items.filter((i) => words.every((w) => i.toLowerCase().includes(w))) });
    return division.blocks.map((b) => isGroup(b) ? { ...b, sections: b.sections.map(f).filter((s) => s.items.length) } : f(b))
      .filter((b) => isGroup(b) ? b.sections.length : b.items.length);
  }, [q, division]);
  const name = (b: Block) => (isGroup(b) ? b.group : b.name);
  const n = (b: Block) => (isGroup(b) ? b.sections.reduce((m, s) => m + s.items.length, 0) : b.items.length);
  const head = (title: string, c: number) => (
    <div className="border-b-2 pb-2" style={{ borderColor: company.color }}>
      <h2 className="text-2xl font-bold">{title} <span className="text-base font-normal text-muted-foreground">{count(c)}</span></h2>
    </div>
  );

  return (
    <>
      <Header>
        <div className="pb-10 pt-4">
          <Link to="/" className="inline-flex items-center text-sm text-on-ink-muted hover:text-on-ink"><ChevronLeft className="size-4" /> All companies</Link>
          <div className="mt-5 inline-flex h-16 items-center rounded-xl bg-card px-5"><Logo slots={[...(division.logo ? [division.logo] : []), company.slug]} name={company.name} color={company.color} /></div>
          <h1 className="mt-4 text-4xl font-extrabold">{division.title}</h1>
          <p className="mt-2 text-on-ink-muted">{divisionCount(division)} products. Call us for stock and a quote.</p>
        </div>
      </Header>
      <div className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-3 sm:px-6">
          <label className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <Search className="size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="w-full bg-transparent text-sm outline-none" />
          </label>
          <nav className="no-scrollbar flex gap-2 overflow-x-auto">
            {blocks.map((b) => <a key={name(b)} href={`#${slugify(name(b))}`} className="shrink-0 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium hover:border-accent hover:text-accent">{name(b)}</a>)}
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {blocks.length === 0 && <p className="py-16 text-center text-muted-foreground">No product matches your search. Call us and we will help you find it.</p>}
        {blocks.map((b) => (
          <section key={name(b)} id={slugify(name(b))} className="scroll-mt-32 pt-12">
            {head(name(b), n(b))}
            {!isGroup(b) && b.description && <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{b.description}</p>}
            <Banner src={bannerSrc(company.slug, division.slug, name(b))} alt={name(b)} />
            {isGroup(b) ? b.sections.map((s) => (
              <div key={s.name} className="mt-6">
                <h3 className="text-lg font-semibold">{s.name} <span className="text-sm font-normal text-muted-foreground">{count(s.items.length)}</span></h3>
                <List items={s.items} />
              </div>
            )) : <List items={b.items} />}
          </section>
        ))}
      </div>
    </>
  );
}
