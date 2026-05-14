"use client";
// components/ProductCard.tsx

import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className="card-tea flex flex-col h-full"
      aria-label={`${product.name} ${product.weight}`}
    >
      {/* Image / visual area */}
      <div className="relative h-56 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-44 h-44 rounded-full bg-tea-gold/5 group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute w-32 h-32 rounded-full bg-tea-green/5 group-hover:scale-125 transition-transform duration-700 delay-75" />
        </div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <Image
            src="/cafeistan.webp"
            alt={product.name}
            fill
            className="w-full h-full object-contain p-4"
          />
        </div>
        {product.badge && (
          <div className="absolute top-3 left-3 bg-tea-green text-white font-body font-bold text-[10px] tracking-widest uppercase px-3 py-1.5 z-20">
            {product.badge}
          </div>
        )}
        {product.originalPrice && (
          <div className="absolute top-3 right-3 bg-red-500 text-white font-body font-bold text-[10px] tracking-wide uppercase px-2 py-1 z-20">
            SALE
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <p className="font-body text-[10px] font-bold uppercase tracking-widest text-tea-green mb-1">
          Premium Tea
        </p>
        <h3 className="font-display text-xl font-bold text-tea-brown-dark leading-tight mb-2">
          {product.name}{" "}
          <span className="text-tea-brown font-normal">– {product.weight}</span>
        </h3>
        <p className="font-body text-sm text-tea-brown leading-relaxed mb-4 flex-1">
          {product.description}
        </p>

        {/* Features */}
        <ul
          className="flex flex-wrap gap-1.5 mb-4"
          aria-label="Product features"
        >
          {product.features.map((f) => (
            <li
              key={f}
              className="bg-tea-green/10 text-tea-green font-body text-[11px] font-bold uppercase tracking-wide px-2.5 py-1"
            >
              {f}
            </li>
          ))}
        </ul>

        {/* Gold divider */}
        <div className="divider-leaf mb-4">
          <span aria-hidden="true" className="text-tea-gold text-xs">
            🍃
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="font-display text-2xl font-bold text-tea-brown-dark">
            {formatPrice(totalPrice)}
          </span>
          {product.originalPrice && (
            <span className="font-body text-xs text-tea-brown">
              <span className="line-through">
                {formatPrice(product.originalPrice * quantity)}{" "}
              </span>
              <span className="px-3">
                You saved{" "}
                {formatPrice(
                  (product.originalPrice - product.price) * quantity,
                )}
              </span>
            </span>
          )}
        </div>

        {/* Quantity selector */}
        <div
          className="flex items-center mb-4 border border-tea-cream-dark w-fit"
          role="group"
          aria-label="Quantity"
        >
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="w-9 h-9 flex items-center justify-center bg-tea-cream hover:bg-tea-cream-dark transition-colors duration-200 font-bold text-lg text-tea-brown-dark"
          >
            −
          </button>
          <span className="w-10 h-9 flex items-center justify-center font-body font-bold text-tea-brown-dark border-x border-tea-cream-dark select-none text-sm">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => Math.min(20, q + 1))}
            aria-label="Increase quantity"
            className="w-9 h-9 flex items-center justify-center bg-tea-cream hover:bg-tea-cream-dark transition-colors duration-200 font-bold text-lg text-tea-brown-dark"
          >
            +
          </button>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          className={`w-full py-3 font-body font-bold tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
            added
              ? "bg-tea-green text-tea-cream"
              : "bg-tea-brown-dark text-tea-cream hover:bg-tea-green hover:shadow-lg hover:-translate-y-0.5"
          }`}
          aria-live="polite"
        >
          {added ? (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
              Added to Cart!
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272"
                />
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
