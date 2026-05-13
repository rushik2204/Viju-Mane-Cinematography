import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { motion } from "framer-motion";
import { Film, Star } from "lucide-react";

export const Route = createFileRoute("/films")({
  head: () => ({
    meta: [
      { title: "Films — Viju Mane" },
      { name: "description", content: "Nine feature films and fifteen screenplays by Marathi director Viju Mane — from Gojiree to Mamachya Govyala Jauya." },
      { property: "og:title", content: "Films directed by Viju Mane" },
      { property: "og:description", content: "A filmography of Marathi cinema." },
    ],
  }),
  component: Films,
});

const films = [
  { title: "Mamachya Govyala Jauya", year: "2026", note: "In production · A friendship hangover, in the spirit of Struggler Saala.", featured: true },
  { title: "Chuk Bhul Dyavi Ghyavi", year: "—", note: "Directed & written." },
  { title: "Pandu", year: "—", note: "Directed & written." },
  { title: "Monkey Baat", year: "—", note: "Written." },
  { title: "Bioscope (Ek Hota Kau)", year: "—", note: "Directed segment & written." },
  { title: "Shikari", year: "—", note: "Directed & written." },
  { title: "Sharyat", year: "—", note: "Directed & written." },
  { title: "Khel Mandala", year: "—", note: "Directed & written." },
  { title: "Tee Ratr", year: "—", note: "Directed & written." },
  { title: "Gojiree", year: "—", note: "Directed & written." },
];

function Films() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Filmography · Director & Writer"
        title={<>Nine films. Fifteen screenplays. <em className="text-gradient-gold font-light">One stubborn voice.</em></>}
        subtitle="Two decades of Marathi cinema, from rural epics to youth dramas — each film a different attempt at the same question: what does this land sound like, right now?"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <div className="grid gap-px bg-border rounded-xl overflow-hidden">
          {films.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className={`group relative bg-background hover:bg-card transition-all p-8 md:p-10 grid md:grid-cols-12 gap-6 items-center ${f.featured ? "border-l-4 border-gold" : ""}`}
            >
              <div className="md:col-span-1 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</div>
              <div className="md:col-span-6">
                <div className="font-display text-3xl md:text-4xl group-hover:text-gold transition flex items-center gap-3">
                  {f.title}
                  {f.featured && <Star size={18} className="text-gold fill-gold" />}
                </div>
              </div>
              <div className="md:col-span-2 font-mono text-sm text-gold">{f.year}</div>
              <div className="md:col-span-3 text-sm text-muted-foreground">{f.note}</div>
              <Film className="absolute right-6 top-6 text-gold/0 group-hover:text-gold/20 transition" size={80} />
            </motion.div>
          ))}
        </div>

        <div className="mt-16 relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 backdrop-blur p-10 shadow-soft">
          <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-sage opacity-40 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gradient-sunset opacity-30 blur-3xl" />
          <div className="relative">
            <div className="ornament-divider mb-5 max-w-[16rem] text-[10px] uppercase tracking-[0.4em]">
              Production House
            </div>
            <div className="font-display text-4xl">
              Vijumanea <em className="text-gradient-sunset font-light">Private Limited</em>
            </div>
            <p className="mt-5 text-muted-foreground max-w-2xl leading-relaxed">
              A regional cinema and digital content studio built to back stories
              that the mainstream often forgets — rooted in Maharashtra, ambitious
              for the world.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
