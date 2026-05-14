// lib/whatsapp.ts
// ─────────────────────────────────────────────────────────────
// INTERNAL ONLY — never exposed to the browser.
// The customer never sees a WhatsApp link. When they place an
// order the API route calls generateOwnerWhatsAppLink() and
// returns the URL only to itself (server-side) or sends it as
// a server-to-owner notification.
// ─────────────────────────────────────────────────────────────

// ⚠️  Replace with your own WhatsApp number (country code + number, no + or spaces)
export const OWNER_WHATSAPP_NUMBER = "923001234567";

export interface OrderItem {
  name: string;
  weight: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderPayload {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  orderId: string;
}

/**
 * Builds the WhatsApp deep-link the OWNER opens to confirm the order.
 * This URL is never sent to the customer's browser.
 */
export function generateOwnerWhatsAppLink(order: OrderPayload): string {
  const itemLines = order.items
    .map(
      (item) =>
        `  • ${item.name} – ${item.weight} × ${item.quantity} = Rs. ${(
          item.unitPrice * item.quantity
        ).toLocaleString()}`,
    )
    .join("\n");

  const message = `🛍️ NEW ORDER — Cafeistan
━━━━━━━━━━━━━━━━━━━━
Order ID : ${order.orderId}
━━━━━━━━━━━━━━━━━━━━
👤 Customer  : ${order.customerName}
📞 Phone     : ${order.customerPhone}
📍 Address   : ${order.customerAddress}
━━━━━━━━━━━━━━━━━━━━
📦 Items:
${itemLines}
━━━━━━━━━━━━━━━━━━━━
💰 Total     : Rs. ${order.totalAmount.toLocaleString()}
━━━━━━━━━━━━━━━━━━━━
Please confirm and arrange delivery. Thank you!`;

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
