"use client";
// app/components/ClientShell.tsx
//
// This is the ONLY "use client" boundary at the page level.
// It wraps Navbar, CartDrawer, OrderModal, and Toast —
// the purely interactive pieces. All section content is
// rendered server-side in app/page.tsx.

import { useState, useCallback } from "react";
import Navbar      from "@/components/Navbar";
import CartDrawer  from "@/components/CartDrawer";
import OrderModal  from "@/components/OrderModal";
import Toast       from "@/components/Toast";

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [cartOpen,    setCartOpen]    = useState(false);
  const [orderOpen,   setOrderOpen]   = useState(false);
  const [toastMsg,    setToastMsg]    = useState("");
  const [toastType,   setToastType]   = useState<"success" | "info">("info");
  const [toastVisible,setToastVisible]= useState(false);

  const showToast = useCallback((msg: string, type: "success" | "info" = "info") => {
    setToastMsg(msg);
    setToastType(type);
    setToastVisible(true);
  }, []);

  const handleCheckout = () => {
    setCartOpen(false);
    setOrderOpen(true);
  };

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      {/* Page sections rendered server-side */}
      <main id="main-content">{children}</main>

      {/* Client-only interactive overlays */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={handleCheckout}
      />
      <OrderModal
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
      />
      <Toast
        message={toastMsg}
        visible={toastVisible}
        type={toastType}
        onHide={() => setToastVisible(false)}
      />
    </>
  );
}
