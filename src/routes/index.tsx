import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Film, Feather, Megaphone, Sparkles, Heart, Mic, Quote, Star, Calendar, MapPin, Award } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import portrait1 from "@/assets/viju-portrait-1.png";
import portrait2 from "@/assets/viju-portrait-2.png";
import portrait3 from "@/assets/viju-portrait-3.png";
import portrait4 from "@/assets/viju-portrait-4.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Viju Mane — Director · Poet · Storyteller" },
      { name: "description", content: "Marathi film director, poet, brand strategist & cultural pioneer. Explore the work of Viju Mane." },
      { property: "og:title", content: "Viju Mane — Director · Poet · Storyteller" },
      { property: "og:description", content: "The many crafts of Viju Mane — cinema, poetry, brand and culture." },
    ],
  }),
  component: Index,
});

const crafts = [
  { icon: Film, title: "Director & Writer", to: "/films", text: "9+ feature films, 15+ scripts.", tint: "gold" },
  { icon: Sparkles, title: "Digital Pioneer", to: "/digital", text: "Struggler Saala · Jabari Khabari.", tint: "copper" },
  { icon: Feather, title: "Poet & Lyricist", to: "/poetry", text: "20+ film songs · solo stage show.", tint: "caramel" },
  { icon: Megaphone, title: "Brand Strategist", to: "/brand", text: "Real estate · political marketing.", tint: "sienna" },
  { icon: Mic, title: "Actor", to: "/acting", text: "DK Rao in REGE · Zepto films.", tint: "mahogany" },
  { icon: Heart, title: "Social Advocate", to: "/social", text: "Signal School · child welfare.", tint: "crimson" },
] as const;

const tintMap: Record<string, { bg: string; border: string; text: string }> = {
  gold: { bg: "bg-gold/10", border: "border-gold/40", text: "text-gold" },
  copper: { bg: "bg-copper/15", border: "border-copper/50", text: "text-copper" },
  caramel: { bg: "bg-caramel/15", border: "border-caramel/40", text: "text-caramel" },
  sienna: { bg: "bg-sienna/15", border: "border-sienna/50", text: "text-sienna" },
  mahogany: { bg: "bg-mahogany/25", border: "border-mahogany/60", text: "text-sienna" },
  crimson: { bg: "bg-crimson/15", border: "border-crimson/50", text: "text-crimson" },
};

const marquee = [
  "गोजीरी", "तीरात्र", "खेळ मांडला", "शर्यत", "शिकारी",
  "बायोस्कोप", "Monkey Baat", "पांडू", "चूक भूल द्यावी घ्यावी",
];

function Index() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Aurora color blobs */}
        <div className="aurora-blob bg-copper top-20 -left-20 h-[420px] w-[420px]" />
        <div className="aurora-blob bg-gold top-40 right-0 h-[380px] w-[380px]" style={{ animationDelay: "-6s" }} />
        <div className="aurora-blob bg-mahogany bottom-0 left-1/3 h-[320px] w-[320px]" style={{ animationDelay: "-12s" }} />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-24 grid lg:grid-cols-12 gap-12 items-center relative">
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-xs uppercase tracking-[0.5em] text-gold mb-8"
            >
              ❋ A storyteller of many tongues
            </motion.div>

            <h1 className="font-display text-[14vw] sm:text-[10vw] lg:text-[8.5rem] leading-[0.92] tracking-[-0.04em]">
              <span className="block">Viju</span>
              <span className="block italic font-light text-gradient-gold">Mane.</span>
            </h1>

            <p className="font-marathi text-2xl md:text-3xl text-gold/90 mt-8">
              कथा सांगणारा, कविता लिहिणारा, फ्रेम मांडणारा.
            </p>

            <p className="mt-8 max-w-xl text-muted-foreground text-lg leading-relaxed">
              Director of nine feature films. Pioneer of the Marathi web with{" "}
              <em className="text-foreground">Struggler Saala</em>. Poet on stage,
              strategist in boardrooms, voice for forgotten children at traffic
              signals — all the same person, all one craft: telling the truth, beautifully.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/films"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-ink px-7 py-3.5 text-sm font-medium hover:shadow-glow transition"
              >
                Explore the work <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 text-foreground px-7 py-3.5 text-sm hover:bg-gold/10 transition"
              >
                The story so far
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-frame">
              <img src={portrait1} alt="Viju Mane portrait" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-background">
                <div className="text-xs uppercase tracking-[0.3em] text-gold-light">Now in production</div>
                <div className="font-display text-2xl mt-2">Mamachya Govyala Jauya — 2026</div>
              </div>
            </div>
            <div className="absolute -top-6 -left-6 h-20 w-20 border-l-2 border-t-2 border-gold" />
            <div className="absolute -bottom-6 -right-6 h-20 w-20 border-r-2 border-b-2 border-gold" />
          </motion.div>
        </div>

        {/* marquee titles */}
        <div className="border-y border-border/60 bg-muted/40 py-6 overflow-hidden">
          <div className="marquee flex gap-16 whitespace-nowrap">
            {[...marquee, ...marquee].map((t, i) => (
              <span key={i} className="font-display text-3xl text-muted-foreground hover:text-gold transition">
                {t} <span className="text-gold mx-8">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SEVEN CRAFTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <div className="flex items-end justify-between gap-8 mb-16 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-4">Seven Crafts · One Storyteller</div>
            <h2 className="font-display text-5xl md:text-6xl max-w-2xl leading-tight">
              A career that refuses <em className="text-gradient-gold font-light">to sit still.</em>
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Each discipline is a different lens on the same obsession — capturing
            human moments that linger long after the screen fades to black.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crafts.map((c, i) => {
            const t = tintMap[c.tint];
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <Link
                  to={c.to}
                  className="hover-lift group block h-full rounded-xl border border-border/60 bg-card/40 backdrop-blur p-8 hover:bg-card/80 transition-all duration-500 relative overflow-hidden"
                >
                  <div className={`absolute -top-20 -right-20 h-40 w-40 rounded-full ${t.bg} blur-3xl opacity-60 group-hover:opacity-100 transition`} />
                  <div className="relative flex items-center justify-between mb-10">
                    <div className={`h-12 w-12 rounded-lg ${t.bg} border ${t.border} flex items-center justify-center group-hover:scale-110 transition`}>
                      <c.icon className={t.text} size={20} />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  </div>
                  <div className={`relative font-display text-2xl mb-2 ${t.text} transition`}>{c.title}</div>
                  <div className="relative text-sm text-muted-foreground">{c.text}</div>
                  <div className={`relative mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] ${t.text} opacity-0 group-hover:opacity-100 transition`}>
                    Open <ArrowRight size={12} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PALETTE BAND — visual pause with brown/gold ribbon */}
      <section className="relative">
        <div className="h-2 bg-gradient-gold" />
        <div className="bg-gradient-mocha py-20">
          <div className="max-w-6xl mx-auto px-6 lg:px-10 text-center">
            <div className="ornament-divider mb-8 max-w-md mx-auto text-xs uppercase tracking-[0.4em]">
              ✦ A palette of warmth ✦
            </div>
            <h3 className="font-display text-4xl md:text-5xl leading-tight">
              Stories steeped in <span className="text-gradient-copper italic">earth, gold &amp; ember.</span>
            </h3>
            <p className="mt-6 text-muted-foreground max-w-xl mx-auto">
              From mahogany interiors of old Pune wadas to the marigold light of a Konkan dusk —
              every frame is a love letter to the colours of home.
            </p>
            <div className="mt-10 flex justify-center gap-3 flex-wrap">
              {[
                { c: "bg-gold", l: "Marigold" },
                { c: "bg-copper", l: "Copper" },
                { c: "bg-caramel", l: "Caramel" },
                { c: "bg-sienna", l: "Sienna" },
                { c: "bg-mahogany", l: "Mahogany" },
                { c: "bg-brown-deep", l: "Cocoa" },
                { c: "bg-crimson", l: "Kumkum" },
              ].map((s) => (
                <div key={s.l} className="flex items-center gap-2 rounded-full border border-border/60 bg-ink/40 backdrop-blur px-4 py-2">
                  <span className={`h-3 w-3 rounded-full ${s.c} ring-2 ring-background`} />
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="h-2 bg-gradient-copper" />
      </section>

      {/* FEATURED QUOTE / SHOWCASE */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-cinematic opacity-60" />
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid md:grid-cols-12 gap-12 items-center relative">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-frame">
              <img src={portrait2} alt="Viju Mane" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="text-gold text-6xl font-display leading-none">“</div>
            <p className="font-display text-3xl md:text-4xl leading-snug">
              I don’t make films. I make <span className="text-gradient-gold italic">memories with subtitles.</span>
              Whether it’s a frame, a verse, or a campaign — the only currency
              I trade in is feeling.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="h-px w-12 bg-gold" />
              <div>
                <div className="font-display text-lg">Viju Mane</div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Pune · Mumbai</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE STATS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gradient-copper rounded-xl overflow-hidden p-px">
          {[
            ["9+", "Feature Films Directed", "text-gradient-gold"],
            ["15+", "Screenplays Written", "text-gradient-copper"],
            ["20+", "Songs Penned", "text-gradient-gold"],
            ["100+", "Events Designed", "text-gradient-copper"],
          ].map(([n, l, cls]) => (
            <div key={l} className="bg-background p-10 text-center hover:bg-card/60 transition group">
              <div className={`font-display text-5xl md:text-6xl ${cls} group-hover:scale-110 inline-block transition`}>{n}</div>
              <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNEY TIMELINE */}
      <section className="max-w-6xl mx-auto px-6 lg:px-10 py-24">
        <div className="text-center mb-20">
          <div className="text-xs uppercase tracking-[0.4em] text-terracotta mb-4">A Life in Chapters</div>
          <h2 className="font-display text-5xl md:text-6xl">
            From <em className="text-gradient-sunset font-light">page</em> to <em className="text-gradient-gold font-light">premiere</em>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
          {[
            { year: "1998", title: "First verse, first byline", text: "Began writing poetry & journalism in Pune.", color: "sage", Icon: Feather },
            { year: "2008", title: "Step behind the camera", text: "Assistant direction on early Marathi features.", color: "periwinkle", Icon: Film },
            { year: "2014", title: "Pandu releases", text: "A breakout that defined a tone — heart-led, humour-soaked.", color: "rose", Icon: Star },
            { year: "2018", title: "Struggler Saala", text: "Pioneered Marathi long-form on the web.", color: "terracotta", Icon: Sparkles },
            { year: "2022", title: "Manatala Kahi Kahihi", text: "Solo poetry stage show — sold-out across cities.", color: "gold", Icon: Mic },
            { year: "2026", title: "Mamachya Govyala Jauya", text: "New feature in production.", color: "copper", Icon: Award },
          ].map((it, i) => (
            <motion.div
              key={it.year}
              initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className={`relative flex items-center gap-6 mb-10 ${i % 2 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="hidden md:block flex-1" />
              <div
                className="absolute left-4 md:left-1/2 -translate-x-1/2 h-9 w-9 rounded-full flex items-center justify-center backdrop-blur z-10 border"
                style={{ backgroundColor: `var(--${it.color})`, borderColor: `var(--${it.color})`, opacity: 0.95 }}
              >
                <it.Icon size={14} className="text-background" />
              </div>
              <div className="flex-1 ml-16 md:ml-0">
                <div className={`rounded-xl border border-border/60 bg-card/70 backdrop-blur p-6 hover-lift ${i % 2 ? "md:mr-12" : "md:ml-12"}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar size={12} className="text-muted-foreground" />
                    <span className="font-mono text-xs tracking-widest text-muted-foreground">{it.year}</span>
                  </div>
                  <div className="font-display text-2xl mb-1">{it.title}</div>
                  <div className="text-sm text-muted-foreground">{it.text}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRESS / TESTIMONIALS */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-pastel opacity-30" />
        <div className="aurora-blob bg-sage top-0 left-10 h-[300px] w-[300px]" />
        <div className="aurora-blob bg-rose bottom-0 right-10 h-[280px] w-[280px]" style={{ animationDelay: "-8s" }} />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
          <div className="flex items-end justify-between gap-8 mb-14 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-[0.4em] text-terracotta mb-4">In Their Words</div>
              <h2 className="font-display text-4xl md:text-5xl max-w-2xl">
                What collaborators <em className="text-gradient-sunset font-light">say</em>
              </h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { q: "Viju directs the way a poet writes — every silence is intentional.", a: "Mahesh Manjrekar", r: "Filmmaker", color: "rose" },
              { q: "Rare to find a strategist who reads Mardhekar between meetings.", a: "Brand Lead, Pune Realty", r: "Client", color: "periwinkle" },
              { q: "His verses turned a routine evening into a memory I carry still.", a: "Audience, Manatala", r: "Pune, 2023", color: "sage" },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-border/70 bg-background/80 backdrop-blur p-8 shadow-soft hover-lift relative overflow-hidden"
              >
                <div
                  className="absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl opacity-50"
                  style={{ backgroundColor: `var(--${t.color})` }}
                />
                <Quote size={28} className="mb-4" style={{ color: `var(--${t.color})` }} />
                <p className="font-display text-lg leading-relaxed mb-6 relative">{t.q}</p>
                <div className="flex items-center gap-3 relative">
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center font-display text-base text-background"
                    style={{ backgroundColor: `var(--${t.color})` }}
                  >
                    {t.a[0]}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{t.a}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-widest">{t.r}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK STRIP */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-24">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-rose mb-4">Selected Works</div>
            <h2 className="font-display text-5xl md:text-6xl">A few <em className="text-gradient-gold font-light">favourites</em>.</h2>
          </div>
          <Link to="/films" className="text-sm uppercase tracking-[0.3em] text-muted-foreground hover:text-gold transition flex items-center gap-2">
            All work <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { img: portrait3, title: "Pandu", year: "2014", tag: "Feature Film", color: "terracotta" },
            { img: portrait2, title: "Struggler Saala", year: "2018", tag: "Web Series", color: "periwinkle" },
            { img: portrait1, title: "Manatala Kahi Kahihi", year: "2022", tag: "Stage Poetry", color: "rose" },
          ].map((w, i) => (
            <motion.div
              key={w.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden shadow-soft hover-lift"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img src={w.img} alt={w.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/10 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 text-background">
                <div
                  className="inline-block text-[10px] uppercase tracking-[0.3em] px-2 py-1 rounded-full backdrop-blur mb-3 border border-background/30"
                  style={{ backgroundColor: `color-mix(in oklab, var(--${w.color}) 50%, transparent)` }}
                >
                  {w.tag}
                </div>
                <div className="font-display text-2xl">{w.title}</div>
                <div className="text-xs uppercase tracking-[0.3em] opacity-80 mt-1">{w.year}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AVAILABILITY / NOW STRIP */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-8">
        <div className="rounded-2xl border border-border/60 bg-gradient-sage p-8 md:p-12 grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald opacity-60" />
                <span className="relative inline-flex rounded-full h-3 w-3" style={{ backgroundColor: "var(--emerald)" }} />
              </span>
              <span className="text-xs uppercase tracking-[0.4em] text-foreground/70">Currently</span>
            </div>
            <p className="font-display text-2xl md:text-3xl leading-snug">
              Filming <em className="italic text-gradient-sunset">Mamachya Govyala Jauya</em> · open to one brand campaign for Q3 2026.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm text-foreground/80 md:justify-end">
            <MapPin size={16} style={{ color: "var(--terracotta)" }} />
            <span>Pune · Mumbai · Goa</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-2xl border border-gold/30 p-12 md:p-20 bg-card/80 shadow-soft">
          <img src={portrait4} alt="" className="absolute right-0 top-1/2 -translate-y-1/2 h-[120%] opacity-10 hidden md:block" />
          <div className="relative max-w-2xl">
            <div className="text-xs uppercase tracking-[0.4em] text-gold mb-6">A new collaboration</div>
            <h3 className="font-display text-4xl md:text-6xl leading-tight">
              Have a story that needs a <em className="text-gradient-gold font-light">director?</em>
            </h3>
            <p className="mt-6 text-muted-foreground text-lg">
              Films, brand worlds, poetry events, civic campaigns — if it moves
              people, let's talk.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-ink px-8 py-4 font-medium hover:shadow-glow transition"
            >
              Start a conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
