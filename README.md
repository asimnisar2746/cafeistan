# Cafeistan — Premium Tea E-Commerce

A modern, fully server-side-rendered Next.js 14 storefront for Cafeistan tea.

## Tech Stack
- **Next.js 14** (App Router, RSC)
- **TypeScript**
- **Tailwind CSS**
- **React Context** (cart state, localStorage-persisted)

---

## Quick Start

```bash
npm install
cp .env.local.example .env.local   # add your site URL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customisation

### 1. WhatsApp number (owner notifications)
Edit `lib/whatsapp.ts`:
```ts
export const OWNER_WHATSAPP_NUMBER = "923001234567"; // your number
```

### 2. Products (add / edit / remove)
Edit `lib/products.ts`. Adding a 4th+ product automatically switches
the product grid to horizontal scroll on all screen sizes.

### 3. Prices
Update the `price` field in `lib/products.ts` (in Rs.).

### 4. Site URL (SEO)
Set `NEXT_PUBLIC_SITE_URL` in `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## Architecture

```
app/
  layout.tsx              # Root layout — SSR, SEO metadata, JSON-LD
  page.tsx                # Homepage — SERVER COMPONENT
  components/
    ClientShell.tsx       # Client boundary (navbar, cart, modals)
  sections/
    HeroSection.tsx       # SSR
    FeaturesStrip.tsx     # SSR
    ProductsSection.tsx   # SSR wrapper
    QuoteBand.tsx         # SSR
    ContactSection.tsx    # SSR
  api/
    order/route.ts        # POST — processes order, owner WhatsApp link

components/
  Navbar.tsx              # Client (scroll state, cart badge)
  ProductCard.tsx         # Client (add-to-cart interactions)
  CartDrawer.tsx          # Client (slide-in cart)
  OrderModal.tsx          # Client (checkout form)
  Toast.tsx               # Client (notifications)
  Footer.tsx              # SSR

context/
  CartContext.tsx         # Client — global cart state + localStorage

lib/
  products.ts             # Product data
  whatsapp.ts             # Owner notification (server-only)
  metadata.ts             # SEO metadata + JSON-LD
  utils.ts                # Shared helpers
```

## How the "hidden WhatsApp" order flow works

1. Customer fills out the order form and clicks **Confirm Order**.
2. Browser `POST`s to `/api/order` — a Next.js Route Handler.
3. The server builds the WhatsApp deep-link with the full order details
   and returns it as `notificationUrl` alongside a success response.
4. The client opens `notificationUrl` in a tiny background window
   (`width=1,height=1`) — the owner's WhatsApp opens with a
   pre-filled message, invisible to the customer.
5. The customer sees only the **Order Received** confirmation screen
   with their Order ID.

> **Note:** For a production deployment replace the background `window.open`
> with a server-side call to the WhatsApp Cloud API or Twilio so no
> browser window is needed at all.
