import { checkout } from "../../../src/infrastructure/checkout";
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
  return Response.json({ url: await checkout(key, cart.data) });
}
