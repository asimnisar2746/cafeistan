"use client";
// components/OrderModal.tsx

import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
}

type FormState = "idle" | "submitting" | "success" | "error";

export default function OrderModal({ open, onClose }: OrderModalProps) {
  const { items, totalAmount, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<FormState>("idle");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          customerAddress: address,
          items: items.map((i) => ({
            name: i.product.name,
            weight: i.product.weight,
            quantity: i.quantity,
            unitPrice: i.product.price,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      // Order confirmed successfully
      // Server will send email and WhatsApp notification to owner
      setOrderId(data.orderId);
      setStatus("success");
      clearCart();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Please try again.");
      setStatus("error");
    }
  };

  const handleClose = () => {
    setStatus("idle");
    setError("");
    setName("");
    setPhone("");
    setAddress("");
    onClose();
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Place your order"
    >
      <div className="modal-box">
        {status === "success" ? (
          /* ── Success state ─────────────────────────────── */
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-tea-green/15 flex items-center justify-center mx-auto mb-4 text-3xl">
              ✅
            </div>
            <h2 className="font-display text-2xl font-bold text-tea-brown-dark mb-2">
              Order Received!
            </h2>
            <p className="font-body text-sm text-tea-brown mb-1">
              Thank you for your order. We will confirm it shortly.
            </p>
            <p className="font-body text-xs text-tea-brown/70 mb-6">
              Order ID:{" "}
              <strong className="text-tea-brown-dark">{orderId}</strong>
            </p>
            <div className="bg-tea-green/10 border border-tea-green/20 p-4 mb-6 text-left">
              <p className="font-body text-sm text-tea-green font-bold">
                What happens next?
              </p>
              <ul className="mt-2 space-y-1 font-body text-xs text-tea-brown list-disc list-inside">
                <li>Our team will review your order</li>
                <li>You'll receive a confirmation call/message</li>
                <li>Delivery arranged within 24 hours</li>
              </ul>
            </div>
            <button onClick={handleClose} className="btn-primary w-full">
              Continue Shopping
            </button>
          </div>
        ) : (
          /* ── Form state ────────────────────────────────── */
          <>
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-tea-cream-dark">
              <div>
                <h2 className="font-display text-xl font-bold text-tea-brown-dark">
                  Complete Your Order
                </h2>
                <p className="font-body text-xs text-tea-brown mt-0.5">
                  Fill in your details below
                </p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close"
                className="p-2 text-tea-brown hover:text-tea-brown-dark transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="px-6 py-5 space-y-4"
            >
              {/* Order summary */}
              <div className="bg-tea-cream border border-tea-cream-dark p-4">
                <p className="font-body text-[10px] font-bold uppercase tracking-widest text-tea-green mb-3">
                  Order Summary
                </p>
                <ul className="space-y-2">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex justify-between font-body text-sm text-tea-brown"
                    >
                      <span>
                        {product.name} – {product.weight} × {quantity}
                      </span>
                      <span className="font-bold text-tea-brown-dark">
                        {formatPrice(product.price * quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-tea-cream-dark mt-3 pt-3 flex justify-between">
                  <span className="font-body text-sm font-bold uppercase tracking-wider text-tea-brown">
                    Total
                  </span>
                  <span className="font-display text-lg font-bold text-tea-brown-dark">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Customer fields */}
              <div>
                <label
                  htmlFor="order-name"
                  className="font-body text-xs font-bold uppercase tracking-widest text-tea-brown block mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ahmed Khan"
                  required
                  autoComplete="name"
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="font-body text-xs font-bold uppercase tracking-widest text-tea-brown block mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0300 1234567"
                  required
                  autoComplete="tel"
                  className="input-field"
                />
              </div>

              <div>
                <label
                  htmlFor="order-address"
                  className="font-body text-xs font-bold uppercase tracking-widest text-tea-brown block mb-1.5"
                >
                  Delivery Address *
                </label>
                <textarea
                  id="order-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street / City"
                  required
                  autoComplete="street-address"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>

              {/* Error */}
              {status === "error" && error && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 p-3 font-body text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full py-4 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {status === "submitting" ? (
                  <>
                    <svg
                      className="w-4 h-4 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    Placing Order…
                  </>
                ) : (
                  "Confirm Order"
                )}
              </button>

              <p className="font-body text-[11px] text-tea-brown/60 text-center">
                By placing an order you agree to our terms. We will contact you
                to confirm delivery.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
