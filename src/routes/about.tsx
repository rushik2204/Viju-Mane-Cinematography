import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import portrait3 from "@/assets/viju-portrait-3.png";
import portrait4 from "@/assets/viju-portrait-4.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Viju Mane" },
      { name: "description", content: "The story of Viju Mane — director, poet, strategist and founder of Vijumanea Private Limited." },
      { property: "og:title", content: "About Viju Mane" },
      { property: "og:description", content: "Cinema, poetry and culture across seven crafts." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="The Person Behind The Frame"
        title={<>A polymath shaped by <em className="text-gradient-gold font-light">Maharashtra’s soil</em>, sound and stories.</>}
        subtitle="Viju Mane writes, directs, recites, strategises and serves — sometimes all in the same week. The thread that runs through it all is a stubborn belief that regional craft, told with global ambition, can change minds."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-frame">
              <img src={portrait3} alt="Viju Mane" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-frame">
              <img src={portrait4} alt="Viju Mane portrait" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-10 text-lg leading-relaxed text-muted-foreground">
          <p className="font-display text-3xl text-foreground italic">
            “Every craft I practice is the same craft, just wearing different clothes.”
          </p>

          <p>
            Viju Mane is a Marathi film director, screenwriter, poet, brand
            strategist, event designer and actor — and the founder of{" "}
            <span className="text-gold">Vijumanea Private Limited</span>, a
            production house focused on regional cinema and digital content
            with a distinct, unmistakable voice.
          </p>
          <p>
            With nine feature films and over fifteen screenplays to his name,
            Viju has spent two decades shaping how Maharashtra sees itself on
            screen — from the rural lyricism of <em>Gojiree</em> and <em>Khel Mandala</em> to
            the youth-soaked friendship hangover of <em>Struggler Saala</em>, the
            web series that quietly opened the door for an entire industry.
          </p>
          <p>
            He is a poet first, always. Over twenty film songs, countless
            jingles, and a touring solo poetry show —{" "}
            <em className="text-gold not-italic">Manatala Kahi Kahihi</em> — that
            keeps the Marathi spoken-word stage alive.
          </p>
          <p>
            Off the set, he advises real-estate giants, runs sharp political
            campaigns, designs cultural festivals like <em>PanchMahabhut Lokotsav</em>{" "}
            and <em>ShivMandir Art Festival</em>, and partners with the
            Maharashtra Pollution Control Board on sustainability storytelling.
            He is also one of Marathi cinema’s loudest advocates for the
            ethical, ambitious use of AI in creative work.
          </p>
          <p>
            And then, almost as an afterthought, he plays the iconic <span className="text-gold">DK Rao</span> in <em>REGE</em>, shows up in your favourite Zepto ad, and shows up — quietly — for the children of Mahila Pareewartan Sanstha and the Signal School movement.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-8">
            {[
              ["Born for", "the stage and the lens"],
              ["Based in", "Pune & Mumbai"],
              ["Founder of", "Vijumanea Pvt. Ltd."],
              ["Also known for", "DK Rao, REGE"],
            ].map(([k, v]) => (
              <div key={k} className="border-l border-gold/40 pl-4">
                <div className="text-xs uppercase tracking-[0.25em] text-gold">{k}</div>
                <div className="mt-1 text-foreground">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
