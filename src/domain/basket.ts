export function subtotal(cart: number[], prices: readonly { price: number }[]) {
  return cart.reduce((sum, n, i) => sum + prices[i].price * n, 0);
}
export function adjust(cart: number[], index: number, delta: number) {
  return cart.map((count, i) =>
    index === i ? Math.min(10, Math.max(0, count + delta)) : count,
  );
}
