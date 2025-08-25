// Localização: src/lib/firebase-admin.ts
// CÓDIGO FINAL E SIMPLIFICADO

import admin from 'firebase-admin';

// Este código garante que o Firebase Admin seja inicializado apenas uma vez.
if (!admin.apps.length) {
  try {
    // Lê a variável de ambiente que contém o JSON completo.
    const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

    if (!serviceAccountJson) {
      throw new Error('A variável de ambiente FIREBASE_SERVICE_ACCOUNT_JSON não está definida.');
    }

    // Converte o JSON de string para objeto
    const serviceAccount = JSON.parse(serviceAccountJson);

    // Inicializa o app usando as credenciais do objeto
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    console.log("Firebase Admin inicializado com sucesso.");

  } catch (error) {
    console.error('Falha CRÍTICA na inicialização do Firebase Admin:', error);
  }
}

// Exporta a instância do Firestore Admin
export const adminDb = admin.firestore();
