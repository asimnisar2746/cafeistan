// app/sections/QuoteBand.tsx  — SERVER COMPONENT

export default function QuoteBand() {
  return (
    <section aria-label="Brand quote" className="bg-tea-green py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <span aria-hidden="true" className="text-4xl block mb-5">
          ☕
        </span>
        <blockquote className="font-accent italic text-3xl md:text-4xl text-tea-cream leading-snug mb-4">
          "Every sip carries the story of the mountains."
        </blockquote>
        <p className="font-body text-[11px] uppercase tracking-widest text-tea-cream/50">
          — The Cafeistan Promise
        </p>
      </div>
    </section>
  );
}
