import { PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsSection() {
  const manyCards = PRODUCTS.length > 3;

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-tea-cream py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-14">
          <p className="font-body text-[10px] font-bold uppercase tracking-[.4em] text-tea-green mb-3">
            Our Collection
          </p>
          <h2 id="products-heading" className="section-heading mb-4">
            Choose Your Pack
          </h2>
          <div className="divider-leaf max-w-xs mx-auto mb-5">
            <span aria-hidden="true" className="text-tea-gold text-sm">
              🍃
            </span>
          </div>
          <p className="font-body text-base text-tea-brown max-w-md mx-auto">
            Three sizes, one uncompromising quality. Pick the pack that suits
            your household and add it to your cart in seconds.
          </p>
        </header>
        <div
          className={`products-scroll ${manyCards ? "many-cards" : "three-or-fewer"}`}
          role="list"
          aria-label="Tea products"
        >
          {PRODUCTS.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <p
          className="text-center font-body text-xs text-tea-brown/50 mt-4 md:hidden"
          aria-hidden="true"
        >
          ← swipe to see all packs →
        </p>
      </div>
    </section>
  );
}
