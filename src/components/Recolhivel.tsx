"use client";

import { useState, type ReactNode } from "react";

/**
 * No celular, mostra só o começo do conteúdo com um botão "Ver mais".
 * A partir de `sm` o conteúdo aparece inteiro, sem botão.
 */
export default function Recolhivel({
  children,
  altura = "max-h-[22rem]",
  fundo = "from-white",
  rotulo = "Ver mais",
}: {
  children: ReactNode;
  /** Altura visível no celular enquanto fechado (classe Tailwind max-h-*). */
  altura?: string;
  /** Cor do degradê de corte, igual ao fundo da seção (from-white, from-surface…). */
  fundo?: string;
  rotulo?: string;
}) {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="relative">
      <div className={aberto ? "" : `${altura} overflow-hidden sm:max-h-none sm:overflow-visible`}>
        {children}
      </div>
      {!aberto && (
        <div className="relative -mt-24 flex h-24 items-end justify-center sm:hidden">
          <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${fundo} to-transparent`} />
          <button
            type="button"
            onClick={() => setAberto(true)}
            aria-expanded={false}
            className="btn btn-outline relative min-h-11 bg-white px-5 py-2.5 text-sm"
          >
            {rotulo}
          </button>
        </div>
      )}
    </div>
  );
}
