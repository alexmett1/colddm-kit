import { getStripe } from "@/lib/stripe";

/**
 * Creates a Stripe Checkout subscription session for a Clerk user.
 * Kept for reference: checkout is disabled because ColdDM Kit is a billing
 * prototype (see README). /api/stripe/checkout returns 410 instead of calling this.
 */
export async function createCheckoutSession(userId: string): Promise<string | null> {
  const priceId = process.env.STRIPE_PRICE_ID_PRO;
  if (!priceId) throw new Error("Missing STRIPE_PRICE_ID_PRO environment variable");

  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${baseUrl}/billing/success`,
    cancel_url: `${baseUrl}/pricing`,
    metadata: { clerkUserId: userId },
    subscription_data: { metadata: { clerkUserId: userId } },
  });
  return session.url;
}
