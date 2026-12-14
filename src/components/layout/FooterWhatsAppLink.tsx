"use client";

import type { ReactNode } from "react";

/* O botão flutuante de WhatsApp é injetado pelo GTM e abre o formulário de contato.
   O ícone do rodapé aciona esse mesmo botão; sem ele (GTM bloqueado), o link leva à página Fale Conosco. */
export default function FooterWhatsAppLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <a
      href="/fale-conosco"
      aria-label="WhatsApp"
      className={className}
      onClick={(event) => {
        const floatingButton = document.querySelector<HTMLButtonElement>(".pwa-fab");
        if (!floatingButton) return;
        event.preventDefault();
        floatingButton.click();
      }}
    >
      {children}
    </a>
  );
}
