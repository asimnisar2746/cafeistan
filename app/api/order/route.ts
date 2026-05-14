// app/api/order/route.ts
import { NextRequest, NextResponse } from "next/server";
import { type OrderPayload } from "@/lib/whatsapp";
import { generateOrderId } from "@/lib/utils";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// Get owner email from environment
const OWNER_EMAIL = process.env.OWNER_EMAIL || "asimnisar250@gmail.com";

async function sendOrderEmail(order: OrderPayload) {
  const itemLines = order.items
    .map(
      (item) =>
        `• ${item.name} – ${item.weight} × ${item.quantity} = Rs. ${(
          item.unitPrice * item.quantity
        ).toLocaleString()}`,
    )
    .join("\n");

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4a3f32; border-bottom: 2px solid #d4a574; padding-bottom: 10px;">
        🛍️ New Order — Cafeistan
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr>
          <td style="padding: 8px; font-weight: bold;">Order ID</td>
          <td style="padding: 8px;">${order.orderId}</td>
        </tr>
        <tr style="background-color: #f9f9f9;">
          <td style="padding: 8px; font-weight: bold;">Customer Name</td>
          <td style="padding: 8px;">${order.customerName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; font-weight: bold;">Phone</td>
          <td style="padding: 8px;">${order.customerPhone}</td>
        </tr>
        <tr style="background-color: #f9f9f9;">
          <td style="padding: 8px; font-weight: bold;">Address</td>
          <td style="padding: 8px;">${order.customerAddress}</td>
        </tr>
      </table>
      <h3 style="color: #4a3f32;">Order Items:</h3>
      <pre style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; overflow-x: auto;">${itemLines}</pre>
      <h3 style="color: #4a3f32; font-size: 18px;">
        Total Amount: Rs. ${order.totalAmount.toLocaleString()}
      </h3>
      <p style="color: #666; font-size: 12px; margin-top: 20px;">
        Please confirm and arrange delivery. Thank you!
      </p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Cafeistan Orders <onboarding@resend.dev>",
      to: [OWNER_EMAIL],
      subject: `🛍️ New Order #${order.orderId} - Rs. ${order.totalAmount.toLocaleString()}`,
      html: htmlContent,
    });
    console.log("✅ Email sent successfully to owner");
  } catch (emailError) {
    console.error("❌ Failed to send email:", emailError);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // ── Validate input ──────────────────────────────────────
    const { customerName, customerPhone, customerAddress, items } = body as {
      customerName: string;
      customerPhone: string;
      customerAddress: string;
      items: Array<{
        name: string;
        weight: string;
        quantity: number;
        unitPrice: number;
      }>;
    };

    if (!customerName?.trim())
      return NextResponse.json({ error: "Name is required." }, { status: 400 });
    if (!customerPhone?.trim())
      return NextResponse.json(
        { error: "Phone is required." },
        { status: 400 },
      );
    if (!customerAddress?.trim())
      return NextResponse.json(
        { error: "Address is required." },
        { status: 400 },
      );
    if (!items?.length)
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });

    const totalAmount = items.reduce(
      (sum, i) => sum + i.unitPrice * i.quantity,
      0,
    );

    const orderId = generateOrderId();

    const order: OrderPayload = {
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      items,
      totalAmount,
      orderId,
    };

    // ── Send email notification to owner ───────────────────
    await sendOrderEmail(order);

    return NextResponse.json({
      success: true,
      orderId,
      totalAmount,
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
