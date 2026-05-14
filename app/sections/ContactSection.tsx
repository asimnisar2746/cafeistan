const HOW_TO_ORDER = [
  {
    step: "01",
    title: "Browse & Add to Cart",
    desc: "Pick your preferred pack size and quantity, then click Add to Cart",
  },
  {
    step: "02",
    title: "Review Your Cart",
    desc: "Open the cart, check your items and click Place Order",
  },
  {
    step: "03",
    title: "Enter Your Details",
    desc: "Provide your name, phone number and delivery address.",
  },
  {
    step: "04",
    title: "Sit Back & Relax",
    desc: "We confirm your order and arrange doorstep delivery within 24 hours.",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-tea-cream-dark py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="font-body text-[10px] font-bold uppercase tracking-[.4em] text-tea-green mb-3">
              Get In Touch
            </p>
            <h2 id="contact-heading" className="section-heading mb-5">
              How to <span className="text-tea-green">Order</span>
            </h2>
            <div className="divider-leaf mb-6 max-w-[200px]">
              <span aria-hidden="true" className="text-tea-gold text-sm">
                🍃
              </span>
            </div>
            <p className="font-body text-base text-tea-brown leading-relaxed mb-8">
              Ordering is simple — no account needed. Just add your items, fill
              in your delivery details, and we'll take care of the rest.
            </p>

            {/* Contact details */}
            <address className="not-italic space-y-4 mb-8">
              {[
                { icon: "📞", label: "Call Us", value: "+92 312 541 1366" },
                { icon: "✉️", label: "Email", value: "hello@cafeistan.com" },
                {
                  icon: "⏰",
                  label: "Service Hours",
                  value: "9:00 AM - 9:00 PM, Daily",
                },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 bg-tea-brown flex items-center justify-center text-white text-base flex-shrink-0"
                    aria-hidden="true"
                  >
                    {row.icon}
                  </div>
                  <div>
                    <p className="font-body text-[10px] text-tea-brown uppercase tracking-wider">
                      {row.label}
                    </p>
                    <p className="font-body font-bold text-tea-brown-dark text-sm">
                      {row.value}
                    </p>
                  </div>
                </div>
              ))}
            </address>
          </div>

          {/* Right — how to order steps */}
          <div className="bg-white p-8 border border-tea-cream-dark">
            <h3 className="font-display text-xl font-bold text-tea-brown-dark mb-6">
              Step-by-Step
            </h3>
            <ol className="space-y-6" aria-label="Order steps">
              {HOW_TO_ORDER.map((s) => (
                <li key={s.step} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl font-bold text-tea-gold/30 leading-none w-10 flex-shrink-0"
                  >
                    {s.step}
                  </span>
                  <div>
                    <p className="font-body font-bold text-tea-brown-dark text-sm mb-1">
                      {s.title}
                    </p>
                    <p className="font-body text-sm text-tea-brown leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
