// ARQUIVO ATUALIZADO: src/app/api/cartao-credito/gerar-cobranca/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe'; // Supondo que você tenha um arquivo de configuração do Stripe em 'src/lib/stripe.ts'

export async function POST(request: NextRequest) {
  try {
    // Extrai os dados necessários do corpo da requisição
    // Ex: ID do serviço, preço, informações do usuário, etc.
    const body = await request.json();
    const { servicoId, precoEmCentavos, nomeServico, clienteEmail } = body;

    // Validação básica dos dados recebidos
    if (!servicoId || !precoEmCentavos || !nomeServico) {
      return NextResponse.json({ error: 'Dados insuficientes para gerar a cobrança.' }, { status: 400 });
    }

    // URLs de redirecionamento com o novo domínio
    const successUrl = `https://servirlar.com.br/meus-agendamentos?pagamento=sucesso&servico=${servicoId}`;
    const cancelUrl = `https://servirlar.com.br/servico/${servicoId}?pagamento=cancelado`;

    // Cria a sessão de checkout no Stripe
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'], // Define o método de pagamento como Cartão de Crédito
      line_items: [
        {
          price_data: {
            currency: 'brl', // Moeda: Real Brasileiro
            product_data: {
              name: nomeServico,
              description: `Agendamento de serviço na plataforma ServirLar.`,
            },
            unit_amount: precoEmCentavos, // O preço deve ser em centavos (ex: R$ 50,00 = 5000 )
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      customer_email: clienteEmail, // Opcional, mas recomendado para preencher o e-mail do cliente
      metadata: {
        servicoId: servicoId, // Adiciona metadados para identificar o pedido depois
      },
    });

    // Retorna a URL da sessão de checkout para o frontend
    return NextResponse.json({ checkoutUrl: session.url });

  } catch (error) {
    console.error('Erro ao criar sessão de checkout do Stripe:', error);
    return NextResponse.json({ error: 'Falha ao processar o pagamento. Tente novamente.' }, { status: 500 });
  }
}
