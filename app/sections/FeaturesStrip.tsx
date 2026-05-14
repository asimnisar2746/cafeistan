// app/sections/FeaturesStrip.tsx  — SERVER COMPONENT

const FEATURES = [
  { icon: "🌿", label: "100% Natural"      },
  { icon: "🏔️", label: "Mountain Grown"    },
  { icon: "📦", label: "Fresh Packaging"   },
  { icon: "🚀", label: "Fast Delivery"     },
  { icon: "🌱", label: "No Additives"      },
  { icon: "☕", label: "Expert Blended"    },
];

export default function FeaturesStrip() {
  return (
    <section aria-label="Why choose Cafeistan" className="bg-tea-cream py-10 border-b border-tea-cream-dark">
      <div className="max-w-5xl mx-auto px-6">
        <ul
          className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center"
          role="list"
        >
          {FEATURES.map((f) => (
            <li key={f.label} className="flex flex-col items-center gap-2 group">
              <span aria-hidden="true" className="text-2xl group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </span>
              <span className="font-body text-[10px] font-bold uppercase tracking-widest text-tea-brown">
                {f.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
