import Stripe from "stripe";
import { products } from "../../app/products";
export async function checkout(key: string, quantities: number[]) {
  const root = process.env.STORE_URL || "http://localhost:3000";
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: root + "/?success=1",
    cancel_url: root,
    line_items: quantities
      .map((quantity, i) => ({
        quantity,
        price_data: {
          currency: "brl",
          unit_amount: products[i].price,
          product_data: { name: products[i].name },
        },
      }))
      .filter((v) => v.quantity),
  });
  return session.url;
}
