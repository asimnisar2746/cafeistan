"use client";
// components/Toast.tsx

import { useEffect, useState } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onHide: () => void;
  type?: "success" | "info";
}

export default function Toast({ message, visible, onHide, type = "info" }: ToastProps) {
  const [animClass, setAnimClass] = useState("");

  useEffect(() => {
    if (visible) {
      setAnimClass("toast-enter");
      const t = setTimeout(() => {
        setAnimClass("toast-exit");
        setTimeout(onHide, 400);
      }, 2800);
      return () => clearTimeout(t);
    }
  }, [visible, onHide]);

  if (!visible && !animClass) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 shadow-2xl ${animClass} ${
        type === "success" ? "bg-tea-green" : "bg-tea-brown-dark"
      } text-tea-cream`}
    >
      <span aria-hidden="true" className="text-lg">
        {type === "success" ? "✅" : "🛍️"}
      </span>
      <span className="font-body font-bold text-sm tracking-wide">{message}</span>
    </div>
  );
}
