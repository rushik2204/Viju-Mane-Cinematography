import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";

export const Route = createFileRoute("/poetry")({
  head: () => ({
    meta: [
      { title: "Poetry & Lyrics — Viju Mane" },
      { name: "description", content: "Twenty film songs, countless jingles and a touring solo show — Manatala Kahi Kahihi." },
      { property: "og:title", content: "Poetry & Lyrics by Viju Mane" },
      { property: "og:description", content: "Words on stage, screen and airwaves." },
    ],
  }),
  component: Poetry,
});

const verses = [
  "मनातलं काही काही\nबाहेर पडतं ओठांतून —\nआणि मग तीच कविता होते.",
  "रस्त्यांवर चालताना\nपावलांच्या तालावर\nएक गाणं तयार होतं.",
  "Some songs aren’t written.\nThey are remembered\nfrom a life you never lived.",
];

function Poetry() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Poet · Lyricist · Performer"
        title={<>Words first. <em className="text-gradient-gold font-light">Always words.</em></>}
        subtitle="Before the camera, before the campaign, before the strategy — there is a notebook, and a verse waiting to be written."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-8 grid md:grid-cols-3 gap-6">
        {[
          ["20+", "Film songs penned"],
          ["100s", "TVC jingles written"],
          ["1", "Solo stage show, touring"],
        ].map(([n, l]) => (
          <div key={l} className="p-8 rounded-xl border border-border bg-card/40">
            <div className="font-display text-5xl text-gradient-gold">{n}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground">{l}</div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">Solo Stage Show</div>
            <h2 className="font-display text-5xl md:text-6xl leading-tight">
              Manatala <em className="text-gradient-gold font-light">Kahi Kahihi</em>
            </h2>
            <p className="font-marathi text-2xl text-gold/80 mt-2">मनातलं काही काही</p>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              An acclaimed solo poetry performance — one man, a microphone, and
              the murmur of the things we carry but rarely say out loud. A show
              that refuses to be just a reading; it is theatre, confession and
              cinema, in one breath.
            </p>
          </div>
          <div className="relative aspect-[4/5] rounded-xl border border-gold/30 bg-ink/60 p-10 flex items-center justify-center">
            <div className="absolute top-6 left-6 font-mono text-xs text-gold">— act i —</div>
            <p className="font-marathi text-3xl md:text-4xl text-gold leading-relaxed text-center whitespace-pre-line">
              {verses[0]}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {verses.map((v, i) => (
            <div key={i} className="p-10 rounded-xl border border-border bg-card/40 min-h-64 flex items-center">
              <p className={`whitespace-pre-line text-xl leading-relaxed ${i < 2 ? "font-marathi text-gold/90" : "font-display italic text-foreground"}`}>
                {v}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
