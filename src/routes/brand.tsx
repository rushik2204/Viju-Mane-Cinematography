import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Building2, Vote } from "lucide-react";

export const Route = createFileRoute("/brand")({
  head: () => ({
    meta: [
      { title: "Brand & Strategy — Viju Mane" },
      { name: "description", content: "Brand strategist for Mohan Group, Panvelkar Group, La-Luxuria and Maharashtra’s top political leadership." },
      { property: "og:title", content: "Brand strategy by Viju Mane" },
      { property: "og:description", content: "Real estate, political and cultural marketing." },
    ],
  }),
  component: Brand,
});

function Brand() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Brand Marketer & Strategist"
        title={<>The same instinct that frames a shot <em className="text-gradient-gold font-light">positions a brand.</em></>}
        subtitle="A second discipline, practiced quietly — strategic communication for some of Maharashtra’s biggest builders, ballot boxes and boardrooms."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-2 gap-8">
        <div className="p-10 rounded-xl border border-border bg-card/40 hover:border-gold/60 transition">
          <Building2 className="text-gold mb-6" size={32} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Real Estate</div>
          <div className="font-display text-3xl mb-6">Building brands that build cities.</div>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex justify-between border-b border-border/50 pb-3"><span>Mohan Group</span><span className="text-gold font-mono text-sm">Strategy</span></li>
            <li className="flex justify-between border-b border-border/50 pb-3"><span>Panvelkar Group</span><span className="text-gold font-mono text-sm">Strategy</span></li>
            <li className="flex justify-between"><span>La-Luxuria</span><span className="text-gold font-mono text-sm">Strategy</span></li>
          </ul>
        </div>

        <div className="p-10 rounded-xl border border-border bg-card/40 hover:border-gold/60 transition">
          <Vote className="text-gold mb-6" size={32} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Political Marketing</div>
          <div className="font-display text-3xl mb-6">Image, message, momentum.</div>
          <p className="text-muted-foreground leading-relaxed">
            Established brand strategist for Maharashtra’s top political
            leadership. Large-scale image building, narrative architecture and
            communication campaigns — built on the same belief that drives every
            film: the audience is smarter than you think.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="rounded-xl border border-gold/30 p-12 bg-ink/60">
          <div className="font-display text-3xl md:text-4xl max-w-3xl">
            “A brand is just a story told on repeat. The job is to make sure the story is worth repeating.”
          </div>
        </div>
      </section>
    </PageShell>
  );
}
