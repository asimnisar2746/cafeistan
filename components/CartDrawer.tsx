"use client";
// components/CartDrawer.tsx

import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, totalAmount, totalItems, removeItem, updateQuantity, clearCart } = useCart();

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="cart-overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-tea-cream-dark bg-white">
          <div>
            <h2 className="font-display text-xl font-bold text-tea-brown-dark">Your Cart</h2>
            <p className="font-body text-xs text-tea-brown mt-0.5">
              {totalItems} item{totalItems !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 text-tea-brown hover:text-tea-brown-dark transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <span className="text-5xl mb-4" aria-hidden="true">🫖</span>
              <p className="font-display text-lg text-tea-brown-dark mb-2">Your cart is empty</p>
              <p className="font-body text-sm text-tea-brown">Add some tea to get started!</p>
              <button
                onClick={onClose}
                className="mt-6 btn-primary text-xs py-3 px-6"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-4" role="list" aria-label="Cart items">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 bg-white p-4 border border-tea-cream-dark"
                >
                  {/* Visual */}
                  <div className="w-16 h-16 flex items-center justify-center bg-tea-cream rounded flex-shrink-0 text-3xl">
                    {product.emoji}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-bold text-tea-brown-dark leading-tight">
                      {product.name} – {product.weight}
                    </p>
                    <p className="font-body text-xs text-tea-brown mt-0.5">
                      {formatPrice(product.price)} each
                    </p>

                    {/* Qty controls */}
                    <div
                      className="flex items-center gap-0 mt-2 border border-tea-cream-dark w-fit"
                      role="group"
                      aria-label={`Quantity for ${product.name} ${product.weight}`}
                    >
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Decrease"
                        className="w-7 h-7 flex items-center justify-center bg-tea-cream hover:bg-tea-cream-dark transition-colors text-sm font-bold text-tea-brown-dark"
                      >
                        −
                      </button>
                      <span className="w-8 h-7 flex items-center justify-center text-xs font-bold text-tea-brown-dark border-x border-tea-cream-dark">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Increase"
                        className="w-7 h-7 flex items-center justify-center bg-tea-cream hover:bg-tea-cream-dark transition-colors text-sm font-bold text-tea-brown-dark"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Line total + remove */}
                  <div className="flex flex-col items-end justify-between flex-shrink-0">
                    <button
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name} ${product.weight}`}
                      className="text-tea-brown hover:text-red-500 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <p className="font-display text-sm font-bold text-tea-brown-dark">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / summary */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-tea-cream-dark bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="font-body text-sm font-bold uppercase tracking-wider text-tea-brown">
                Total
              </span>
              <span className="font-display text-2xl font-bold text-tea-brown-dark">
                {formatPrice(totalAmount)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full btn-primary text-sm py-4 flex items-center justify-center gap-2"
            >
              Place Order
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
            <button
              onClick={clearCart}
              className="w-full mt-2 font-body text-xs text-tea-brown hover:text-red-500 transition-colors py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
