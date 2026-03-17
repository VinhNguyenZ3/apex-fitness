import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export const PREMIUM_PRICE_ID = "price_placeholder_premium_monthly";

export async function createCheckoutSession(userId: string, email: string) {
  const session = await stripe.checkout.sessions.create({
    customer_email: email,
    metadata: { userId },
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "APEX Premium",
            description: "Unlock all premium workouts, analytics, and programs",
          },
          unit_amount: 1499, // $14.99
          recurring: { interval: "month" },
        },
        quantity: 1,
      },
    ],
    mode: "subscription",
    success_url: `${process.env.AUTH_URL}/dashboard?premium=success`,
    cancel_url: `${process.env.AUTH_URL}/premium?canceled=true`,
  });

  return session;
}
