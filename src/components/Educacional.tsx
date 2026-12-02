import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import Reveal from "@/components/Reveal";
import { AlertTriangleIcon, ArrowRightIcon, CertificateIcon, CheckIcon } from "@/components/icons";

/* ------------------------------------------------------------------ */
/* Revisão técnica — preencha `nome` e `registro` quando o responsável */
/* revisar o conteúdo. Enquanto `nome` for null, o selo mostra         */
/* "Em revisão técnica" em vez de um nome.                             */
/* ------------------------------------------------------------------ */
export const revisaoTecnica = {
  nome: null as string | null,
  cargo: "Engenheiro de Segurança do Trabalho",
  registro: "CREA" as string, // ex.: "CREA-RJ 123456"
  atualizadoEm: "Dezembro/2026",
};

export const orcamento = (servico: string) =>
  `/orcamento?servico=${encodeURIComponent(servico)}`;

type Icone = ComponentType<{ className?: string }>;

export function HeroEducacional({
  eyebrow,
  titulo,
  subtitulo,
}: {
  eyebrow: string;
  titulo: string;
  subtitulo: string;
}) {
  const { nome, cargo, registro, atualizadoEm } = revisaoTecnica;
  return (
    <section className="relative overflow-hidden bg-navy-deep py-10 text-white sm:py-16 lg:py-24">
      <div className="grid-pattern absolute inset-0 opacity-30" />
      <div className="container-fv relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Link
            href="/centro-educacional"
            className="text-xs font-semibold text-brand-200 transition hover:text-white"
          >
            ← Centro Educacional
          </Link>
          <span className="eyebrow mt-4 block text-brand-300">{eyebrow}</span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white text-balance sm:text-5xl">
            {titulo}
          </h1>

          {/* Selo de revisão técnica */}
          <p className="mx-auto mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs text-white/85">
            <CertificateIcon className="h-4 w-4 shrink-0 text-brand-300" />
            {nome ? (
              <span>
                Revisado tecnicamente por <strong className="text-white">{nome}</strong>,{" "}
                {cargo} ({registro})
              </span>
            ) : (
              <span>Em revisão técnica pela equipe FVelloso</span>
            )}
            <span aria-hidden className="text-white/40">•</span>
            <span>Atualizado em {atualizadoEm}</span>
          </p>

          <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">{subtitulo}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Secao({
  titulo,
  intro,
  fundo = "white",
  centro = false,
  children,
}: {
  titulo: string;
  intro?: ReactNode;
  fundo?: "white" | "surface";
  centro?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={`py-12 sm:py-20 lg:py-24 ${
        fundo === "white" ? "border-t border-brand-100 bg-white" : "bg-surface"
      }`}
    >
      <div className="container-fv">
        <Reveal className={`max-w-3xl ${centro ? "mx-auto text-center" : ""}`}>
          <h2 className="mb-3 text-2xl font-bold text-navy sm:mb-4 sm:text-3xl">{titulo}</h2>
          {intro && <div className="space-y-3 leading-relaxed text-ink">{intro}</div>}
        </Reveal>
        {children && <div className="mt-8 sm:mt-10">{children}</div>}
      </div>
    </section>
  );
}

export type CardInfo = { titulo: string; texto: string; icone?: Icone; tag?: string };

export function GradeCards({
  itens,
  colunas = 3,
  compacto = false,
}: {
  itens: CardInfo[];
  colunas?: 2 | 3 | 4;
  /** Duas colunas também no celular (para cards de texto curto). */
  compacto?: boolean;
}) {
  const lg = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[colunas];
  return (
    <div className={`grid gap-3 sm:grid-cols-2 sm:gap-6 ${lg} ${compacto ? "grid-cols-2" : ""}`}>
      {itens.map(({ titulo, texto, icone: Icon, tag }, idx) => (
        <Reveal key={titulo} delay={idx * 50} className="card h-full bg-white p-4 sm:p-6">
          <div className="flex items-center gap-3">
            {Icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" />
              </span>
            )}
            <h3 className="font-bold leading-tight text-navy">{titulo}</h3>
          </div>
          {tag && (
            <span className="mt-2 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
              {tag}
            </span>
          )}
          <p className="mt-2 text-sm leading-relaxed text-ink">{texto}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Passos({ itens }: { itens: { titulo: string; texto: string }[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {itens.map((item, idx) => (
        <Reveal key={item.titulo} as="li" delay={idx * 50} className="card relative flex gap-4 bg-white p-4 sm:p-6">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
            {idx + 1}
          </span>
          <div>
            <h3 className="font-bold text-navy">{item.titulo}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink">{item.texto}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function ListaCheck({ itens }: { itens: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {itens.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink sm:text-base">
          <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Faixa discreta de conversão para o meio da página. */
export function CtaFaixa({
  titulo,
  texto,
  servico,
  botao = "Solicitar diagnóstico",
}: {
  titulo: string;
  texto: string;
  servico: string;
  botao?: string;
}) {
  return (
    <div className="bg-brand-50/70">
      <div className="container-fv flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:py-7">
        <div>
          <p className="font-bold text-navy">{titulo}</p>
          <p className="mt-1 text-sm text-ink">{texto}</p>
        </div>
        <Link href={orcamento(servico)} className="btn btn-primary shrink-0 px-5 py-3 text-sm">
          {botao}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

/** Box compacto de eSocial; a tabela completa fica em /centro-educacional/legislacao. */
export function AlertaESocial({
  itens,
}: {
  itens: { evento: string; quando: string; prazo: string }[];
}) {
  return (
    <Reveal className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
      <p className="flex items-center gap-2 font-bold text-amber-900">
        <AlertTriangleIcon className="h-5 w-5 shrink-0" />
        Atenção ao eSocial
      </p>
      <ul className="mt-3 space-y-2 text-sm text-amber-950">
        {itens.map((i) => (
          <li key={i.evento}>
            <strong>{i.evento}</strong> — {i.quando}. <span>Prazo: {i.prazo}.</span>
          </li>
        ))}
      </ul>
      <Link
        href="/centro-educacional/legislacao#esocial"
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-amber-900 underline-offset-4 hover:underline"
      >
        Ver todos os eventos de SST no eSocial
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </Reveal>
  );
}

export function CtaFinal({
  titulo,
  texto,
  servico,
  botao,
  relacionados,
}: {
  titulo: string;
  texto: string;
  servico: string;
  botao: string;
  relacionados: { label: string; href: string }[];
}) {
  return (
    <section className="border-t border-brand-100 bg-white py-12 sm:py-20">
      <div className="container-fv">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Continue aprendendo</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {relacionados.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="inline-flex min-h-11 items-center rounded-full border border-brand-200 px-4 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                {r.label}
              </Link>
            ))}
          </div>
        </div>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy p-6 text-center text-white sm:p-14">
            <div className="grid-pattern absolute inset-0 opacity-20" />
            <div className="relative z-10 mx-auto max-w-3xl">
              <h2 className="mb-4 text-2xl font-bold sm:text-4xl">{titulo}</h2>
              <p className="mb-6 text-base leading-relaxed text-white/80 sm:mb-8 sm:text-lg">{texto}</p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <Link href={orcamento(servico)} className="btn btn-primary !bg-none bg-white !text-brand-700">
                  {botao}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link href="/#contato" className="btn btn-ghost-light">
                  Falar com especialista
                </Link>
              </div>
              <p className="mt-6 text-xs text-white/60">
                Conteúdo informativo. Não substitui a avaliação técnica do caso concreto.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
