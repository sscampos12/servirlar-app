// ARQUIVO NOVO: src/lib/stripe.ts

import Stripe from 'stripe';

// Valida se a chave secreta do Stripe foi definida no ambiente
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('A variável de ambiente STRIPE_SECRET_KEY não está definida.');
}

// Inicializa a biblioteca do Stripe com a sua chave secreta e a versão da API
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20', // Use a versão mais recente da API do Stripe
  typescript: true,
});
