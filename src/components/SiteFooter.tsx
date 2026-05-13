import { Link } from "@tanstack/react-router";
import { Instagram, Youtube, Twitter, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 border-t border-border/60 bg-muted/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-3xl">
            Viju <span className="text-gradient-gold">Mane</span>
          </div>
          <p className="font-marathi text-gold/80 mt-2 text-sm">
            कथा, कविता आणि किनारे — एकाच कॅनव्हासवर.
          </p>
          <p className="mt-6 text-muted-foreground max-w-md text-sm leading-relaxed">
            Director. Poet. Brand strategist. A storyteller working at the
            intersection of cinema, language and culture in Maharashtra and beyond.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/films" className="hover:text-gold">Films</Link></li>
            <li><Link to="/poetry" className="hover:text-gold">Poetry</Link></li>
            <li><Link to="/digital" className="hover:text-gold">Digital</Link></li>
            <li><Link to="/events" className="hover:text-gold">Events</Link></li>
            <li><Link to="/social" className="hover:text-gold">Social Work</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-gold mb-4">Reach Out</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="mailto:hello@vijumane.in" className="hover:text-gold inline-flex items-center gap-2"><Mail size={14}/> hello@vijumane.in</a></li>
            <li><a href="#" className="hover:text-gold inline-flex items-center gap-2"><Instagram size={14}/> Instagram</a></li>
            <li><a href="#" className="hover:text-gold inline-flex items-center gap-2"><Youtube size={14}/> YouTube</a></li>
            <li><a href="#" className="hover:text-gold inline-flex items-center gap-2"><Twitter size={14}/> X / Twitter</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Vijumanea Private Limited. All stories reserved.</div>
          <div className="font-mono">crafted with light, ink &amp; chai.</div>
        </div>
      </div>
    </footer>
  );
}
