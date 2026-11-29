"use client";
import { useState } from "react";
import { products } from "./products";
const brl = (v: number) =>
  (v / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export default function Shop() {
  const [cart, set] = useState(products.map(() => 0)),
    [message, show] = useState("");
  const amount = cart.reduce((s, n, i) => s + products[i].price * n, 0);
  const change = (i: number, d: number) =>
    set(cart.map((n, k) => (k === i ? Math.min(10, Math.max(0, n + d)) : n)));
  return (
    <>
      <h1>Camisetas</h1>
      <div className="grid">
        {products.map((p, i) => (
          <article key={p.name}>
            <svg viewBox="0 0 120 100" aria-label={p.name}>
              <path
                fill={p.color}
                d="M40 5 Q60 25 80 5 L115 24 103 46 90 40 90 95 30 95 30 40 17 46 5 24Z"
              />
              <circle cx={60} cy={49} r={13} stroke="white" fill="none" />
            </svg>
            <h2>{p.name}</h2>
            <p>{brl(p.price)}</p>
            <nav>
              <button onClick={() => change(i, -1)}>−</button>
              {cart[i]}
              <button onClick={() => change(i, 1)}>+</button>
            </nav>
          </article>
        ))}
      </div>
      <h2>{brl(amount)}</h2>
      <button
        disabled={!amount}
        onClick={async () => {
          const r = await fetch("/api/checkout", {
            method: "POST",
            body: JSON.stringify(cart),
          });
          if (!r.ok) {
            show("Checkout indisponível. Configure o Stripe em modo teste.");
            return;
          }
          location.assign((await r.json()).url);
        }}
      >
        Finalizar compra
      </button>
      <output>{message}</output>
    </>
  );
}
