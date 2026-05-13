import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Globe, Newspaper, Sparkles } from "lucide-react";

export const Route = createFileRoute("/digital")({
  head: () => ({
    meta: [
      { title: "Digital — Struggler Saala & Jabari Khabari | Viju Mane" },
      { name: "description", content: "Pioneer of the Marathi web — creator of Struggler Saala and founder of Jabari Khabari." },
      { property: "og:title", content: "Digital pioneer — Viju Mane" },
      { property: "og:description", content: "Marathi web series and digital news." },
    ],
  }),
  component: Digital,
});

function Digital() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Digital Creator & Pioneer"
        title={<>Before Marathi went online, <em className="text-gradient-gold font-light">he wrote the URL.</em></>}
        subtitle="From web series that crossed oceans to a news platform with a voice all its own — Viju has been quietly shaping how regional India consumes culture on the internet."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-2 gap-8">
        <div className="group p-10 rounded-xl border border-border hover:border-gold/60 bg-card/40 transition relative overflow-hidden">
          <Sparkles className="absolute -right-6 -top-6 text-gold/10" size={180} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">Web Series</div>
          <div className="font-display text-5xl mb-4">Struggler Saala</div>
          <p className="text-muted-foreground leading-relaxed">
            Widely credited with pioneering the Marathi web space. A globally
            popular series that captured the bittersweet hangover of friendship,
            failure and hope in the language of a new generation. The series
            opened the door — and the algorithm — for an entire industry.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="px-3 py-1 text-xs rounded-full border border-gold/40 text-gold">Pioneer</span>
            <span className="px-3 py-1 text-xs rounded-full border border-gold/40 text-gold">Global Reach</span>
            <span className="px-3 py-1 text-xs rounded-full border border-gold/40 text-gold">Marathi Web</span>
          </div>
        </div>

        <div className="group p-10 rounded-xl border border-border hover:border-gold/60 bg-card/40 transition relative overflow-hidden">
          <Newspaper className="absolute -right-6 -top-6 text-gold/10" size={180} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-6">Digital News</div>
          <div className="font-display text-5xl mb-4">Jabari Khabari</div>
          <p className="text-muted-foreground leading-relaxed">
            A digital news platform built around <em className="text-gold not-italic">Jabari</em> — a fearless,
            stylised writing voice that turns regional and industry news into
            something you actually want to read. Founder, voice, and visionary.
          </p>
          <div className="mt-8 flex gap-3">
            <span className="px-3 py-1 text-xs rounded-full border border-gold/40 text-gold">Founder</span>
            <span className="px-3 py-1 text-xs rounded-full border border-gold/40 text-gold">Editorial Voice</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="rounded-xl border border-border p-10 bg-ink/50">
          <Globe className="text-gold mb-6" size={28} />
          <div className="font-display text-3xl">A vocal advocate for AI in creative work.</div>
          <p className="mt-4 text-muted-foreground max-w-3xl">
            Viju mandates AI literacy as a non-negotiable skill for the next
            generation of filmmakers — not as a replacement for craft, but as a
            new instrument in the same orchestra.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
