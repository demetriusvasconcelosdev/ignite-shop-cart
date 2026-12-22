# Adicionando features ao Ignite Shop

Manage an apparel cart and create Stripe Checkout sessions server-side.

## Run locally

With Node 24 run `npm install`, then `npm run dev` and open http://localhost:3000. Run `npm run build` for a production bundle.

Local shirt catalog. Only test keys are accepted. Set STRIPE_SECRET_KEY in .env.local and optionally STORE_URL. The cart is in memory. No order fulfillment or webhook is configured.

## Project structure

The basket domain enforces quantity bounds and computes totals. The API validates submitted counts and passes them to a server-only Stripe adapter.

## Verification

Run `npm run build`.

<!-- fluxo -->
## Fluxo da aplicação

Adicione duas camisetas Orbit a R$ 99,00 cada e confira o total de R$ 198,00. Ao finalizar sem uma chave de teste do Stripe, a API local retornou 503. A tela manteve o carrinho e mostrou o aviso de configuração.

**1. Catálogo**

![Catálogo](docs/fluxo/1.png)

**2. Carrinho com duas camisetas**

![Carrinho com duas camisetas](docs/fluxo/2.png)

**3. Aviso ao tentar finalizar a compra**

![Aviso ao tentar finalizar a compra](docs/fluxo/3.png)

### Regras do checkout

- `POST /api/checkout` verifica primeiro se a chave começa com `sk_test_`. Uma chave ausente ou incompatível resulta em 503 antes da validação do carrinho.
- O corpo contém uma quantidade inteira entre 0 e 10 para cada item do catálogo. A ordem é Orbit, Prisma e Neblina. Com chave de teste configurada, um carrinho vazio ou inválido retorna 400.
- O servidor consulta os preços do catálogo em centavos de real, exclui os itens com quantidade zero e solicita uma sessão de pagamento. O cliente recebe a URL de redirecionamento. A criação de uma sessão no Stripe não foi exercitada.

O [contrato OpenAPI](docs/fluxo/openapi.json) descreve a rota e as respostas previstas. A imagem mostra o exemplo no Swagger UI.

![Operação de checkout e respostas HTTP no Swagger UI](docs/fluxo/4.png)
<!-- /fluxo -->
