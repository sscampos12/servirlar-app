// Localização: src/app/api/send-email/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
import { adminDb } from '@/lib/firebase-admin'; // Importa o adminDb que criamos na Etapa 1
// ALTERAÇÃO: Importando 'query' e 'where' da biblioteca do Admin SDK
import { getFirestore } from 'firebase-admin/firestore';


const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = "Ajuda em Casa <onboarding@resend.dev>";

// Valida os dados do serviço que o frontend vai enviar
const serviceSchema = z.object({
  service: z.string(),
  address: z.string(),
  date: z.string(),
  time: z.string(),
});

export async function POST(req: NextRequest) {
    const serviceData = await req.json();

    const parsed = serviceSchema.safeParse(serviceData);
    if (!parsed.success) {
        return NextResponse.json({ success: false, error: 'Dados do serviço inválidos.' }, { status: 400 });
    }
    const { service, address, date, time } = parsed.data;

    try {
        // 1. O BACKEND busca os profissionais no Firestore
        // ALTERAÇÃO: Usando a sintaxe do Admin SDK
const profQuery = adminDb.collection("professionals")
                         .where("status", "in", ["Aprovado", "Ativo"]);

        const profSnap = await profQuery.get();
        const professionalsToNotify = profSnap.docs.map(doc => doc.data());

        if (professionalsToNotify.length === 0) {
            console.log("Nenhum profissional ativo encontrado para notificar.");
            return NextResponse.json({ success: true, message: "Nenhum profissional para notificar." });
        }

        // 2. O BACKEND envia os e-mails
        const emailPromises = professionalsToNotify.map(prof => {
            if (!prof.email) return Promise.resolve();

            return resend.emails.send({
                from: fromEmail,
                to: [prof.email],
                subject: `Nova Oportunidade: Serviço de ${service} Disponível!`,
                html: `<h1>Olá, ${prof.fullName}!</h1>
                       <p>Um novo serviço de ${service} foi solicitado na sua região.</p>
                       <p><strong>Endereço:</strong> ${address}</p>
                       <p><strong>Data:</strong> ${new Date(date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })} às ${time}</p>
                       <p>Acesse a plataforma para ver mais detalhes.</p>`
            });
        });

        await Promise.all(emailPromises);

        return NextResponse.json({ success: true, message: 'Notificações enviadas com sucesso!' });

    } catch (error) {
        console.error("Erro no backend ao notificar profissionais:", error);
        return NextResponse.json({ success: false, error: 'Falha ao processar notificações.' }, { status: 500 });
    }
}
