// ARQUIVO ATUALIZADO E CORRIGIDO: src/components/logo.tsx

import { cn } from "@/lib/utils";
import React from "react";
import Image from 'next/image';

// O caminho para a imagem foi corrigido para apontar diretamente para a pasta 'public'

export function Logo({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <Image
      src="/logoServirLar.png"
      alt="Logo da ServirLar"
      // Dobrei o valor de width (175 * 2 = 350)
      width={350}
      // Dobrei o valor de height (175 * 2 = 350)
      height={350} 
      // Ajuste a classe CSS para o novo tamanho
      className={cn("w-[350px] h-auto", className)}
      priority 
      {...props}
    />
  );
}