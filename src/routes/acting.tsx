import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import portrait3 from "@/assets/viju-portrait-3.png";

export const Route = createFileRoute("/acting")({
  head: () => ({
    meta: [
      { title: "Acting — Viju Mane" },
      { name: "description", content: "From DK Rao in REGE to Zepto commercials — the on-screen work of Viju Mane." },
      { property: "og:title", content: "Viju Mane — On Screen" },
      { property: "og:description", content: "Cameos, signature roles and ad campaigns." },
    ],
  }),
  component: Acting,
});

function Acting() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Actor · On The Other Side Of The Lens"
        title={<>The director, when he <em className="text-gradient-gold font-light">steps into the frame.</em></>}
        subtitle="A signature role that stuck with a generation, a string of memorable cameos and now a new chapter as the face of bold digital ad campaigns."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-frame">
            <img src={portrait3} alt="Viju Mane" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="p-8 rounded-xl border border-gold/40 bg-ink/60">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Signature Role</div>
            <div className="font-display text-5xl">DK Rao</div>
            <div className="mt-2 text-muted-foreground">in <em className="text-foreground">REGE</em></div>
            <p className="mt-6 text-muted-foreground">
              The portrayal that fans still quote — proof that one carefully
              crafted character can cement a place in a country’s pop culture.
            </p>
          </div>

          <div className="p-8 rounded-xl border border-border bg-card/40">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Marathi Cameos</div>
            <div className="font-display text-3xl">Frequent appearances</div>
            <p className="mt-4 text-muted-foreground">
              Distinct cameos across Marathi cinema — short, sharp, and always
              adding a beat the screenplay didn’t know it needed.
            </p>
          </div>

          <div className="p-8 rounded-xl border border-border bg-card/40">
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Commercials</div>
            <div className="font-display text-3xl">Featured: Zepto</div>
            <p className="mt-4 text-muted-foreground">
              High-profile digital advertising work — most recently as a
              recurring face in Zepto’s ad campaigns. Versatility across formats,
              from a 30-second spot to a 130-minute feature.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
