import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events & Festivals — Viju Mane" },
      { name: "description", content: "100+ large-scale events including PanchMahabhut Lokotsav, Pro Govinda League and ShivMandir Art Festival." },
      { property: "og:title", content: "Event design by Viju Mane" },
      { property: "og:description", content: "Festivals, concepts and cultural moments." },
    ],
  }),
  component: Events,
});

const festivals = [
  { name: "PanchMahabhut Lokotsav", tag: "Cultural Festival", note: "A celebration of the five elements through art, music and folk performance." },
  { name: "Pro Govinda League", tag: "Sport · Tradition", note: "Re-imagining the dahi-handi tradition as a city-wide league." },
  { name: "ShivMandir Art Festival", tag: "Heritage · Art", note: "Art at the threshold of the sacred." },
  { name: "Sanskruti Art Festival", tag: "Art · Community", note: "An annual gathering of regional artists and audiences." },
];

function Events() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Event Designer & Conceptualiser"
        title={<>100+ events. <em className="text-gradient-gold font-light">Each one a frame, scaled up.</em></>}
        subtitle="From festivals that carry tradition forward to civic campaigns for a cleaner Maharashtra — designing public moments that mean something."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {festivals.map((f, i) => (
            <div key={f.name} className="group relative p-10 rounded-xl border border-border bg-card/40 hover:border-gold/60 transition overflow-hidden">
              <div className="absolute top-6 right-6 font-mono text-xs text-muted-foreground">0{i + 1}</div>
              <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">{f.tag}</div>
              <div className="font-display text-3xl group-hover:text-gold transition">{f.name}</div>
              <p className="mt-4 text-muted-foreground">{f.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="rounded-xl border border-gold/30 p-12 bg-ink/60">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Public Service · MPCB</div>
          <div className="font-display text-3xl md:text-4xl max-w-3xl">
            Creative communication for the <em className="text-gradient-gold font-light">Maharashtra Pollution Control Board.</em>
          </div>
          <p className="mt-6 text-muted-foreground max-w-3xl">
            Long-running collaborations with MPCB on environmental
            sustainability, solar energy and waste management — turning policy
            into stories people actually share.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
