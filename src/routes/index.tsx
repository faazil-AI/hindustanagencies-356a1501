import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Header } from "@/components/layout";
import { Logo } from "@/components/media";
import { companies, divisionCount, heroBrands, totalProducts } from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Hindustan Agencies – Electrical Supplies Catalog, Guntur" },
    { name: "description", content: "Electrical supplies since 1958. Browse Finolex, RR Kabel, Panasonic, Anchor and OCI Cables. Call for quotes." },
    { property: "og:title", content: "Hindustan Agencies – Electrical Supplies Catalog" },
    { property: "og:description", content: "Browse what we stock from our trusted brands. Call us for stock and quotes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

function Home() {
  const stats = [["1958", "Serving since"], [String(companies.length), "Brands"], [`${totalProducts}+`, "Products listed"], ["Guntur", "Andhra Pradesh"]];
  return (
    <>
      <Header>
        <div className="pb-14 pt-10 sm:pt-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">Electrical supplies for every project, since 1958.</h1>
          <p className="mt-4 max-w-xl text-lg text-on-ink-muted">Browse what we stock from our trusted brands. Call us for stock and quotes.</p>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroBrands.map((s) => { const c = companies.find((x) => x.slug === s)!; return (
              <div key={s} className="flex h-20 items-center justify-center rounded-xl bg-card px-4 shadow-card"><Logo slots={[s]} name={c.name} color={c.color} /></div>
            ); })}
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-on-ink/15 pt-6 sm:grid-cols-4">
            {stats.map(([v, l]) => <div key={l}><dt className="font-display text-3xl font-bold">{v}</dt><dd className="text-sm text-on-ink-muted">{l}</dd></div>)}
          </dl>
        </div>
      </Header>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-3xl font-bold">Our companies</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((c) => (
            <article key={c.slug} className="overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-lift" style={{ borderTop: `3px solid ${c.color}` }}>
              <div className="flex h-24 items-center justify-center border-b border-border bg-card"><Logo slots={[c.slug]} name={c.name} color={c.color} /></div>
              <div className="p-5">
                <p className="text-sm text-muted-foreground">{c.subtitle}</p>
                {c.divisions.length === 0 ? <p className="mt-4 text-sm italic text-muted-foreground">Divisions will be added soon</p> : (
                  <ul className="mt-3 divide-y divide-border">
                    {c.divisions.map((d) => (
                      <li key={d.slug}>{divisionCount(d) > 0 ? (
                        <Link to="/$company/$division" params={{ company: c.slug, division: d.slug }} className="flex items-center justify-between py-2 text-sm font-medium hover:text-accent">{d.title}<ChevronRight className="size-4" /></Link>
                      ) : (
                        <span className="flex items-center justify-between py-2 text-sm text-muted-foreground">{d.title}<span className="rounded-full bg-muted px-2 text-xs">Coming soon</span></span>
                      )}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-4 text-xs text-muted-foreground">{c.divisions.length} division{c.divisions.length === 1 ? "" : "s"}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
