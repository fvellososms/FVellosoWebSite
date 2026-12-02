import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import {
  CtaFaixa,
  CtaFinal,
  GradeCards,
  HeroEducacional,
  Secao,
} from "@/components/Educacional";
import { AlertTriangleIcon, ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Legislação de SST e eventos do eSocial",
  description:
    "Hierarquia da legislação de Segurança e Saúde no Trabalho, NRs mais aplicadas por setor, fiscalização e prazos dos eventos de SST no eSocial (S-2210, S-2220, S-2240).",
  alternates: { canonical: "/centro-educacional/legislacao" },
};

const hierarquia = [
  { t: "Constituição Federal", d: "Art. 7º, XXII: redução dos riscos inerentes ao trabalho." },
  { t: "CLT — Capítulo V", d: "Arts. 154 a 201: obrigações gerais de segurança e medicina do trabalho." },
  { t: "Portaria 3.214/1978 e atualizações", d: "Aprova e atualiza as Normas Regulamentadoras." },
  { t: "Normas Regulamentadoras (NRs)", d: "Regras técnicas detalhadas, de cumprimento obrigatório." },
];

const setores = [
  { titulo: "Construção civil", texto: "NR-18, NR-35 (altura), NR-06, NR-10, NR-12" },
  { titulo: "Indústria", texto: "NR-12 (máquinas), NR-10, NR-13, NR-15, NR-17, NR-33" },
  { titulo: "Escritórios e serviços", texto: "NR-01, NR-05, NR-07, NR-17 (ergonomia), NR-23" },
  { titulo: "Saúde", texto: "NR-32, NR-07, NR-06, NR-09" },
];

const esocial = [
  { e: "S-2210", n: "Comunicação de Acidente de Trabalho (CAT)", q: "Acidente ou doença do trabalho", p: "Até o 1º dia útil seguinte à ocorrência; em caso de morte, imediatamente" },
  { e: "S-2220", n: "Monitoramento da Saúde do Trabalhador", q: "Cada exame ocupacional (ASO)", p: "Até o dia 15 do mês seguinte ao exame" },
  { e: "S-2240", n: "Condições Ambientais do Trabalho — Agentes Nocivos", q: "Admissão, início ou alteração da exposição", p: "Até o dia 15 do mês seguinte" },
];

export default function LegislacaoPage() {
  return (
    <>
      <HeroEducacional
        eyebrow="Legislação • Normas • eSocial"
        titulo="Legislação de Segurança e Saúde no Trabalho"
        subtitulo="Um guia de referência rápida: de onde vêm as obrigações, quais NRs se aplicam ao seu setor e como funcionam a fiscalização e o eSocial."
      />

      <Secao titulo="Hierarquia das normas" fundo="surface">
        <ol className="mx-auto max-w-3xl space-y-3">
          {hierarquia.map((h, i) => (
            <Reveal key={h.t} as="li" delay={i * 60} className="card flex gap-4 bg-white p-4 sm:p-5" >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
              <div>
                <h3 className="font-bold text-navy">{h.t}</h3>
                <p className="text-sm text-ink">{h.d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Secao>

      <Secao
        titulo="NRs mais aplicadas por setor"
        intro={<p>A NR-01 vale para todas as empresas. As demais dependem das atividades realizadas.</p>}
      >
        <GradeCards itens={setores} colunas={4} />
        <Link href="/nrs" className="btn btn-outline mt-6 px-5 py-3 text-sm">
          Ver todas as Normas Regulamentadoras
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </Secao>

      <Secao
        titulo="Fiscalização"
        fundo="surface"
        intro={
          <>
            <p>
              A fiscalização é feita pelos Auditores-Fiscais do Trabalho, do Ministério do Trabalho e Emprego.
              Eles podem notificar, autuar e, em situação de risco grave e iminente, embargar obras ou
              interditar máquinas e setores.
            </p>
            <p>
              O valor das multas varia conforme a infração, o número de empregados e a reincidência. Além da
              multa, a empresa pode responder na Justiça do Trabalho e em ações regressivas do INSS.
            </p>
          </>
        }
      />

      {/* Tabela completa do eSocial — as demais páginas linkam para cá */}
      <section id="esocial" className="scroll-mt-28 border-t border-brand-100 bg-white py-12 sm:py-20 lg:py-24">
        <div className="container-fv">
          <Reveal className="max-w-3xl">
            <h2 className="mb-3 text-2xl font-bold text-navy sm:mb-4 sm:text-3xl">Eventos de SST no eSocial</h2>
            <p className="leading-relaxed text-ink">
              Desde janeiro de 2023, todos os grupos de empresas enviam as informações de segurança e saúde
              no trabalho pelo eSocial. Estes são os três eventos e seus prazos:
            </p>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:gap-4">
            {esocial.map((x, i) => (
              <Reveal key={x.e} delay={i * 60} className="card grid gap-2 bg-white p-4 sm:grid-cols-[7rem_1fr_1fr] sm:items-center sm:gap-6 sm:p-6">
                <span className="text-xl font-extrabold text-brand-600">{x.e}</span>
                <div>
                  <h3 className="font-bold text-navy">{x.n}</h3>
                  <p className="text-sm text-ink">Quando: {x.q}</p>
                </div>
                <p className="rounded-xl bg-brand-50 px-3 py-2 text-sm font-semibold text-navy">⏱ {x.p}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-xs text-ink/80">
            Prazos conforme o Manual de Orientação do eSocial vigente. Confira sempre a versão mais recente.
          </p>
        </div>
      </section>

      <CtaFaixa
        titulo="Envios do eSocial atrasados ou com erro?"
        texto="Organizamos PGR, PCMSO e LTCAT para que os eventos de SST saiam corretos."
        servico="PGR, PCMSO & LTCAT"
        botao="Regularizar meu eSocial"
      />

      <Secao titulo="Atualizações recentes" fundo="surface">
        <Reveal className="card flex flex-col gap-4 border-l-4 border-l-amber-500 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex gap-3">
            <AlertTriangleIcon className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <p className="text-sm text-ink sm:text-base">
              <strong className="text-navy">NR-01 — riscos psicossociais.</strong> Desde 26/05/2026, o
              gerenciamento de riscos ocupacionais deve incluir fatores psicossociais, como sobrecarga,
              assédio e metas excessivas.
            </p>
          </div>
          <Link href="/saude-mental" className="btn btn-outline shrink-0 px-4 py-2.5 text-sm">
            Saúde Mental
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
      </Secao>

      <CtaFinal
        titulo="Dúvida sobre qual norma se aplica à sua empresa?"
        texto="Fazemos o diagnóstico legal da sua operação e indicamos as prioridades de adequação."
        servico="Consultoria em SMS"
        botao="Solicitar diagnóstico"
        relacionados={[
          { label: "Normas Regulamentadoras", href: "/nrs" },
          { label: "Riscos Ocupacionais", href: "/centro-educacional/riscos" },
          { label: "Saúde Ocupacional", href: "/centro-educacional/saude" },
          { label: "Gestão de SST", href: "/centro-educacional/gestao" },
        ]}
      />
    </>
  );
}
