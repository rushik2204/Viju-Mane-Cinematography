import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Heart, GraduationCap, Cpu } from "lucide-react";

export const Route = createFileRoute("/social")({
  head: () => ({
    meta: [
      { title: "Social Work & Advocacy — Viju Mane" },
      { name: "description", content: "Supporter of Mahila Pareewartan Sanstha, advocate of the Signal School concept and AI literacy." },
      { property: "og:title", content: "Viju Mane — Social Work" },
      { property: "og:description", content: "Child welfare, education and the future of craft." },
    ],
  }),
  component: Social,
});

function Social() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Social Worker & Advocate"
        title={<>Stories on screen. <em className="text-gradient-gold font-light">Action off it.</em></>}
        subtitle="The work that doesn’t fit on a poster — but matters most."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid md:grid-cols-3 gap-6">
        <div className="p-10 rounded-xl border border-border bg-card/40 hover:border-crimson/60 transition">
          <Heart className="text-crimson mb-6" size={28} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Child Welfare</div>
          <div className="font-display text-3xl mb-4">Mahila Pareewartan Sanstha Ashram</div>
          <p className="text-muted-foreground">
            Active supporter of an orphanage dedicated to abandoned girl
            children — quietly funding, mentoring and amplifying their work for
            years.
          </p>
        </div>

        <div className="p-10 rounded-xl border border-border bg-card/40 hover:border-gold/60 transition">
          <GraduationCap className="text-gold mb-6" size={28} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Educational Innovation</div>
          <div className="font-display text-3xl mb-4">Signal School</div>
          <p className="text-muted-foreground">
            A key collaborator with <em className="text-foreground">Samarth Bharat Wyaspeeth</em> — championing the
            <em className="text-gold not-italic"> Signal School</em> concept that brings formal education to
            children living at traffic signals, helping them transition into
            lives of dignity.
          </p>
        </div>

        <div className="p-10 rounded-xl border border-border bg-card/40 hover:border-gold/60 transition">
          <Cpu className="text-gold mb-6" size={28} />
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">AI Advocacy</div>
          <div className="font-display text-3xl mb-4">AI for the next generation of craft.</div>
          <p className="text-muted-foreground">
            A vocal advocate for the efficient, ethical use of AI in creative
            workflows — mandating it as a necessary skill for the future of
            the industry.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="rounded-xl border border-gold/30 bg-gradient-to-br from-ink to-card p-12 text-center">
          <div className="font-display text-3xl md:text-4xl max-w-3xl mx-auto">
            “The most important script I work on every year is the one nobody sees the credits for.”
          </div>
        </div>
      </section>
    </PageShell>
  );
}
