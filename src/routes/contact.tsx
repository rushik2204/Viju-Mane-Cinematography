import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/PageShell";
import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Viju Mane" },
      { name: "description", content: "Get in touch with Viju Mane and Vijumanea Private Limited for films, brand, poetry events and collaborations." },
      { property: "og:title", content: "Contact Viju Mane" },
      { property: "og:description", content: "Films, brand and creative collaborations." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Let’s Make Something"
        title={<>Tell me about <em className="text-gradient-gold font-light">your story.</em></>}
        subtitle="Films, brand worlds, poetry stages, civic campaigns or simply a long conversation over chai — write in."
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-xl border border-border bg-card/40">
            <Mail className="text-gold mb-4" size={22} />
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Email</div>
            <a href="mailto:hello@vijumane.in" className="font-display text-2xl hover:text-gold transition">
              hello@vijumane.in
            </a>
          </div>
          <div className="p-8 rounded-xl border border-border bg-card/40">
            <MapPin className="text-gold mb-4" size={22} />
            <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">Studio</div>
            <div className="font-display text-2xl">Vijumanea Pvt. Ltd.</div>
            <div className="text-muted-foreground mt-1">Pune · Mumbai · Maharashtra</div>
          </div>
          <div className="p-8 rounded-xl border border-gold/30 bg-ink/60">
            <div className="font-marathi text-2xl text-gold/90">
              बोलू, भेटू, चहा घेऊ.
            </div>
            <p className="mt-3 text-muted-foreground text-sm">
              Talk, meet, share a chai. The best stories begin like that.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="lg:col-span-7 p-10 rounded-xl border border-border bg-card/40 space-y-6"
        >
          {sent ? (
            <div className="text-center py-12">
              <CheckCircle2 className="text-gold mx-auto mb-6" size={48} />
              <div className="font-display text-3xl mb-3">Message received.</div>
              <p className="text-muted-foreground">Viju’s team will reach out within a few working days.</p>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-gold">Your name</label>
                  <input required className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-gold">Email</label>
                  <input required type="email" className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground" />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-gold">I’d like to discuss</label>
                <select className="mt-2 w-full bg-background border-b border-border focus:border-gold outline-none py-3 text-foreground">
                  <option>A film / screenplay</option>
                  <option>Brand strategy</option>
                  <option>A poetry event</option>
                  <option>A festival or event design</option>
                  <option>Acting / endorsement</option>
                  <option>Something else</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-gold">Tell the story</label>
                <textarea required rows={5} className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground resize-none" />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-gold text-ink px-7 py-3.5 font-medium hover:shadow-glow transition"
              >
                Send <Send size={16} />
              </button>
            </>
          )}
        </form>
      </section>
    </PageShell>
  );
}
