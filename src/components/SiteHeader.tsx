import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/films", label: "Films" },
  { to: "/digital", label: "Digital" },
  { to: "/poetry", label: "Poetry" },
  { to: "/brand", label: "Brand" },
  { to: "/events", label: "Events" },
  { to: "/acting", label: "Acting" },
  { to: "/social", label: "Social" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-background/70 border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-ink group-hover:glow-ring transition">
            <span className="font-display text-gold text-lg">वि</span>
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg tracking-tight">Viju Mane</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Cinema · Poetry · Craft
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="px-3 py-2 text-sm text-muted-foreground hover:text-gold transition"
              activeProps={{ className: "px-3 py-2 text-sm text-gold" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gradient-gold text-ink px-5 py-2.5 text-sm font-medium hover:shadow-glow transition"
        >
          Let's Collaborate
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-foreground p-2"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col p-6 gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-muted-foreground hover:text-gold border-b border-border/40"
                activeProps={{ className: "py-3 text-base text-gold border-b border-border/40" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
