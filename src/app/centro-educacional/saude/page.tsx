import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import {
  AlertaESocial,
  CtaFaixa,
  CtaFinal,
  GradeCards,
  HeroEducacional,
  ListaCheck,
  Secao,
} from "@/components/Educacional";
import { ArrowRightIcon, FileTextIcon, HeartPulseIcon, SearchCheckIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Saúde Ocupacional: PCMSO, exames e ASO",
  description:
    "O que é saúde ocupacional, como funciona o PCMSO da NR-07, quais são os exames ocupacionais obrigatórios e o que deve constar no ASO.",
  alternates: { canonical: "/centro-educacional/saude" },
};

export default function SaudeOcupacionalPage() {
  return (
    <>
      <HeroEducacional
        eyebrow="NR-07 • Programa de Controle Médico de Saúde Ocupacional"
        titulo="Saúde Ocupacional"
        subtitulo="Como a empresa acompanha a saúde de quem trabalha: PCMSO, exames ocupacionais, ASO e prevenção de doenças do trabalho."
      />

      <Secao
        titulo="O que é saúde ocupacional?"
        fundo="surface"
        intro={
          <>
            <p>
              É o conjunto de ações para prevenir, rastrear e diagnosticar precocemente doenças relacionadas
              ao trabalho. <strong className="text-navy">Não é plano de saúde</strong>: o foco são os riscos
              a que o trabalhador está exposto na função.
            </p>
            <p>
              O médico do trabalho coordena essas ações a partir dos riscos identificados no PGR.
            </p>
          </>
        }
      />

      <Secao
        titulo="PCMSO: o programa que organiza tudo"
        intro={
          <p>
            Toda empresa com empregados CLT precisa ter um PCMSO, elaborado a partir do inventário de riscos
            do PGR. Ele define quais exames cada função faz e com que frequência.
          </p>
        }
      >
        <GradeCards
          colunas={3}
          itens={[
            { titulo: "Baseado no PGR", texto: "Os exames seguem os riscos de cada função, não uma lista padrão.", icone: SearchCheckIcon },
            { titulo: "Relatório analítico", texto: "O médico responsável apresenta anualmente os resultados e as ações.", icone: FileTextIcon },
            { titulo: "Prontuário guardado", texto: "Os registros devem ser mantidos por no mínimo 20 anos após o desligamento.", icone: UsersIcon },
          ]}
        />
      </Secao>

      <Secao
        titulo="Exames ocupacionais"
        fundo="surface"
        intro={<p>A NR-07 prevê cinco momentos em que o exame clínico é obrigatório.</p>}
      >
        <GradeCards
          colunas={3}
          itens={[
            { titulo: "Admissional", texto: "Antes de o trabalhador assumir as atividades." },
            { titulo: "Periódico", texto: "Na frequência definida no PCMSO, conforme os riscos e a idade." },
            { titulo: "Retorno ao trabalho", texto: "No 1º dia de volta, após afastamento de 30 dias ou mais por doença ou acidente." },
            { titulo: "Mudança de risco", texto: "Antes da mudança para atividade com riscos diferentes." },
            { titulo: "Demissional", texto: "Até 10 dias após o desligamento, salvo se o último exame for recente." },
          ]}
        />
      </Secao>

      <Secao
        titulo="ASO: o que precisa constar"
        intro={<p>O Atestado de Saúde Ocupacional é emitido a cada exame e entregue ao trabalhador.</p>}
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <ListaCheck
            itens={[
              "Nome, CPF e função do trabalhador.",
              "Riscos ocupacionais a que está exposto.",
              "Exames realizados e respectivas datas.",
              "Conclusão: apto ou inapto para a função.",
              "Nome e CRM do médico examinador e do responsável pelo PCMSO.",
            ]}
          />
          <AlertaESocial
            itens={[
              { evento: "S-2220", quando: "registra cada exame ocupacional (ASO)", prazo: "até o dia 15 do mês seguinte ao exame" },
              { evento: "S-2210", quando: "comunica acidente ou doença do trabalho (CAT)", prazo: "1º dia útil seguinte; em caso de morte, imediatamente" },
            ]}
          />
        </div>
      </Secao>

      <CtaFaixa
        titulo="Exames vencendo sem controle?"
        texto="Montamos o PCMSO e acompanhamos os vencimentos de ASO da sua equipe."
        servico="PGR, PCMSO & LTCAT"
        botao="Organizar meu PCMSO"
      />

      <Secao
        titulo="Doenças ocupacionais mais comuns"
        fundo="surface"
      >
        <GradeCards
          colunas={4}
          compacto
          itens={[
            { titulo: "LER/DORT", texto: "Lesões por esforço repetitivo e postura inadequada." },
            { titulo: "Perda auditiva", texto: "Exposição prolongada a ruído (PAIR)." },
            { titulo: "Respiratórias", texto: "Poeiras, fumos e agentes químicos." },
            { titulo: "Dermatoses", texto: "Contato da pele com produtos químicos." },
          ]}
        />
        <Reveal className="card mt-6 flex flex-col gap-4 border-l-4 border-l-brand-600 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-3">
            <HeartPulseIcon className="h-6 w-6 shrink-0 text-brand-600" />
            <p className="text-sm text-ink sm:text-base">
              <strong className="text-navy">Saúde mental também é saúde ocupacional.</strong> Ansiedade,
              depressão e burnout estão entre as principais causas de afastamento.
            </p>
          </div>
          <Link href="/saude-mental" className="btn btn-outline shrink-0 px-4 py-2.5 text-sm">
            Saúde Mental
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </Reveal>
      </Secao>

      <CtaFinal
        titulo="Sua empresa está em dia com a NR-07?"
        texto="Elaboramos o PCMSO integrado ao PGR e ajudamos a manter exames e ASOs em ordem."
        servico="PGR, PCMSO & LTCAT"
        botao="Solicitar orçamento de PCMSO"
        relacionados={[
          { label: "Riscos Ocupacionais", href: "/centro-educacional/riscos" },
          { label: "Saúde Mental", href: "/saude-mental" },
          { label: "Legislação e eSocial", href: "/centro-educacional/legislacao" },
        ]}
      />
    </>
  );
}
