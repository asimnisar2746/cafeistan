// components/Footer.tsx  — SERVER COMPONENT

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Products", href: "#products" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-tea-brown-dark text-tea-cream/80">
      <div className="border-b border-tea-cream/10 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span aria-hidden="true" className="text-2xl">
                🍃
              </span>
              <span className="font-display text-2xl font-bold text-tea-cream tracking-wide">
                Cafeistan
              </span>
            </div>
            <p className="font-accent italic text-tea-gold text-lg leading-snug mb-4">
              "Pure Taste, Perfect Moments."
            </p>
            <p className="font-body text-sm leading-relaxed text-tea-cream/60">
              Hand-picked premium teas delivered fresh to your doorstep. Order
              directly for the fastest service.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-body font-bold uppercase tracking-widest text-xs text-tea-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2" role="list">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-body text-sm text-tea-cream/70 hover:text-tea-gold transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="font-body font-bold uppercase tracking-widest text-xs text-tea-gold mb-4">
              Connect
            </h3>
            <p className="font-body text-sm text-tea-cream/60 mb-4">
              Follow us for brewing tips, deals and updates.
            </p>
            <div
              className="flex gap-3"
              role="list"
              aria-label="Social media links"
            >
              {[
                { icon: "facebook", label: "Facebook" },
                { icon: "tiktok", label: "Tiktok" },
              ].map(({ icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-20 h-9 flex items-center justify-center border border-tea-cream/20 hover:border-tea-gold hover:text-tea-gold text-tea-cream/60 transition-all duration-300 font-body text-xs font-bold uppercase"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-body text-tea-cream/40">
          <p>© {year} Cafeistan. All rights reserved.</p>
          <p>Crafted with love for tea lovers everywhere.</p>
          <p>
            Designed and developed by{" "}
            <a
              href="https://www.linkedin.com/in/asimnisar2746"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tea-gold hover:text-tea-cream/80 transition-colors duration-300"
            >
              Asim Nisar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
