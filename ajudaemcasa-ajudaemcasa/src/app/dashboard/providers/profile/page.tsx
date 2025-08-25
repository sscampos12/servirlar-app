// Localização: src/app/dashboard/providers/profile/page.tsx

import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

// Importa o componente de formulário que acabamos de criar
import CompleteProviderProfilePage from '@/components/CompleteProviderProfilePage'; 

// Componente de Carregamento
function LoadingFallback() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Loader2 className="h-16 w-16 animate-spin" />
    </div>
  );
}

// A Página em si, agora muito mais simples
export default function Page() {
  return (
    // O Suspense envolve o componente que usa o hook problemático
    <Suspense fallback={<LoadingFallback />}>
      <CompleteProviderProfilePage />
    </Suspense>
  );
}
