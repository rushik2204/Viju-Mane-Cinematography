import { motion } from "framer-motion";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 pt-20"
      >
        {children}
      </motion.main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12">
      <div className="text-xs uppercase tracking-[0.4em] text-gold mb-6">{eyebrow}</div>
      <h1 className="font-display text-5xl md:text-7xl leading-[1.05] max-w-4xl">{title}</h1>
      {subtitle && (
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</p>
      )}
      <div className="mt-10 h-px w-full bg-gradient-to-r from-gold/60 via-border to-transparent" />
    </section>
  );
}
