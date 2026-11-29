import Stripe from "stripe";
import { z } from "zod";
import { products } from "../../products";
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key?.startsWith("sk_test_")) return new Response(null, { status: 503 });
  const cart = z
    .array(z.number().int().min(0).max(10))
    .length(products.length)
    .safeParse(await req.json());
  if (!cart.success || !cart.data.some(Boolean))
    return new Response(null, { status: 400 });
  const root = process.env.STORE_URL || "http://localhost:3000";
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: root + "/?success=1",
    cancel_url: root,
    line_items: cart.data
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
  return Response.json({ url: session.url });
}
