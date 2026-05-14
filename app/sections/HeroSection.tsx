// app/sections/HeroSection.tsx  — SERVER COMPONENT

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-tea-brown-dark via-[#3d2b2b] to-tea-green-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(201,168,76,0.15),transparent)]" />

      {/* Grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,237,224,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(245,237,224,.4) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating decorations */}
      <div
        aria-hidden="true"
        className="absolute top-24 left-8 text-5xl opacity-10 animate-float"
        style={{ animationDelay: "0s" }}
      >
        🍃
      </div>
      <div
        aria-hidden="true"
        className="absolute top-40 right-12 text-4xl opacity-10 animate-float"
        style={{ animationDelay: "1s" }}
      >
        🌿
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-36 left-16 text-5xl opacity-10 animate-float"
        style={{ animationDelay: "2s" }}
      >
        🍵
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-8 text-3xl opacity-10 animate-float"
        style={{ animationDelay: ".5s" }}
      >
        🌱
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-28 pb-16">
        <p
          className="font-body text-[10px] font-bold uppercase tracking-[.4em] text-tea-gold mb-6 opacity-0-init animate-fade-up"
          style={{ animationFillMode: "forwards" }}
        >
          Premium Pakistani Tea
        </p>

        <h1
          className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-tea-cream leading-none mb-4 opacity-0-init animate-fade-up delay-100"
          style={{ animationFillMode: "forwards" }}
        >
          Cafe
          <em
            className="italic text-tea-gold not-italic"
            style={{ fontStyle: "italic" }}
          >
            istan
          </em>
        </h1>

        <p
          className="font-accent italic text-2xl md:text-3xl text-tea-cream/70 mb-2 opacity-0-init animate-fade-up delay-200"
          style={{ animationFillMode: "forwards" }}
        >
          Pure Taste, Perfect Moments.
        </p>

        <p
          className="font-body text-[11px] text-tea-cream/40 tracking-[.3em] uppercase mb-10 opacity-0-init animate-fade-up delay-300"
          style={{ animationFillMode: "forwards" }}
        >
          Sip the Tradition
        </p>

        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-4 mb-10 opacity-0-init animate-fade-up delay-300"
          style={{ animationFillMode: "forwards" }}
        >
          <div className="h-px w-16 bg-tea-gold/40" />
          <span className="text-tea-gold">🍃</span>
          <div className="h-px w-16 bg-tea-gold/40" />
        </div>

        <p
          className="font-body text-base md:text-lg text-tea-cream/60 max-w-xl mx-auto leading-relaxed mb-12 opacity-0-init animate-fade-up delay-400"
          style={{ animationFillMode: "forwards" }}
        >
          Hand-picked from the finest gardens, blended for those who appreciate
          the art of a perfect cup. Available in 250g, 500g &amp; 1kg packs.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center opacity-0-init animate-fade-up delay-500"
          style={{ animationFillMode: "forwards" }}
        >
          <a href="#products" className="btn-primary">
            Shop Now
          </a>
          <a href="#contact" className="btn-ghost">
            Learn More
          </a>
        </div>
      </div>

      {/* Wave */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z"
            fill="#f5ede0"
          />
        </svg>
      </div>
    </section>
  );
}
