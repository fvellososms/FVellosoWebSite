import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import {
  AlertaESocial,
  CtaFaixa,
  CtaFinal,
  GradeCards,
  HeroEducacional,
  ListaCheck,
  Passos,
  Secao,
} from "@/components/Educacional";
import { AlertTriangleIcon, HeartPulseIcon, LeafIcon, SearchCheckIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Riscos Ocupacionais: tipos, avaliação e PGR",
  description:
    "Entenda a diferença entre perigo e risco, os tipos de riscos ocupacionais, como avaliá-los e como funcionam o GRO e o PGR da NR-01.",
  alternates: { canonical: "/centro-educacional/riscos" },
};

const tipos = [
  { titulo: "Físicos", tag: "Verde no mapa de riscos", texto: "Ruído, vibração, calor, frio, radiações e pressões anormais.", icone: AlertTriangleIcon },
  { titulo: "Químicos", tag: "Vermelho", texto: "Poeiras, fumos, névoas, gases, vapores e substâncias absorvidas pela pele.", icone: LeafIcon },
  { titulo: "Biológicos", tag: "Marrom", texto: "Vírus, bactérias, fungos, parasitas e outros microrganismos.", icone: HeartPulseIcon },
  { titulo: "Ergonômicos", tag: "Amarelo", texto: "Postura, esforço físico, repetitividade, ritmo e organização do trabalho (NR-17).", icone: UsersIcon },
  { titulo: "De acidentes", tag: "Azul", texto: "Máquinas sem proteção, eletricidade, trabalho em altura, quedas e incêndio.", icone: SearchCheckIcon },
];

const niveis = ["Baixo", "Moderado", "Alto"];
const cor = (p: number, s: number) =>
  p + s >= 4 ? "bg-red-500 text-white" : p + s >= 2 ? "bg-amber-300 text-navy" : "bg-emerald-300 text-navy";

export default function RiscosPage() {
  return (
    <>
      <HeroEducacional
        eyebrow="NR-01 • Gerenciamento de Riscos Ocupacionais"
        titulo="Riscos Ocupacionais"
        subtitulo="Como identificar, avaliar e controlar os riscos do trabalho, e o que a NR-01 exige no GRO e no PGR."
      />

      <Secao
        titulo="Perigo não é a mesma coisa que risco"
        fundo="surface"
        intro={
          <>
            <p>
              <strong className="text-navy">Perigo</strong> é a fonte com potencial de causar dano: uma
              escada, um produto químico, uma máquina.{" "}
              <strong className="text-navy">Risco</strong> é a combinação entre a chance de esse dano
              acontecer e a gravidade dele.
            </p>
            <p>
              Uma escada guardada no depósito é um perigo. Um trabalhador subindo nela sem apoio, todos os
              dias, é um risco alto.
            </p>
          </>
        }
      />

      <Secao
        titulo="Os tipos de riscos ocupacionais"
        intro={<p>A classificação mais usada no Brasil, com as cores adotadas nos mapas de riscos.</p>}
      >
        <GradeCards itens={tipos} colunas={3} />
        <p className="mt-6 text-sm text-ink">
          Desde 26/05/2026, a NR-01 também exige que os <strong>fatores de risco psicossociais</strong> sejam
          considerados no gerenciamento de riscos.{" "}
          <a href="/saude-mental" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
            Saiba mais sobre saúde mental no trabalho
          </a>
          .
        </p>
      </Secao>

      <Secao
        titulo="Como avaliar: probabilidade × severidade"
        fundo="surface"
        intro={
          <p>
            Cada risco recebe um nível a partir de duas perguntas: qual a chance de acontecer e quão grave
            seria. O resultado define a prioridade das ações.
          </p>
        }
      >
        <Reveal className="mx-auto max-w-md">
          <div className="grid grid-cols-[auto_repeat(3,1fr)] gap-1.5 text-center text-xs font-semibold sm:text-sm">
            <span />
            {niveis.map((n) => (
              <span key={n} className="pb-1 text-ink">Sev. {n.toLowerCase()}</span>
            ))}
            {[2, 1, 0].map((p) => (
              <div key={p} className="contents">
                <span className="flex items-center pr-2 text-left text-ink">Prob. {niveis[p].toLowerCase()}</span>
                {[0, 1, 2].map((s) => (
                  <span key={s} className={`rounded-lg py-4 ${cor(p, s)}`}>
                    {p + s >= 4 ? "Crítico" : p + s >= 2 ? "Atenção" : "Aceitável"}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-ink/80">Matriz ilustrativa. Cada organização define seus critérios no PGR.</p>
        </Reveal>
      </Secao>

      <Secao
        titulo="GRO e PGR: o que a NR-01 exige"
        intro={
          <p>
            O <strong className="text-navy">GRO</strong> (Gerenciamento de Riscos Ocupacionais) é o processo
            contínuo. O <strong className="text-navy">PGR</strong> (Programa de Gerenciamento de Riscos) é o
            documento que o registra, com dois componentes obrigatórios:
          </p>
        }
      >
        <GradeCards
          colunas={2}
          itens={[
            { titulo: "Inventário de riscos", texto: "Perigos identificados, riscos avaliados, trabalhadores expostos e medidas de prevenção existentes." },
            { titulo: "Plano de ação", texto: "Medidas a implantar, responsáveis, prazos e forma de acompanhamento dos resultados." },
          ]}
        />
      </Secao>

      <CtaFaixa
        titulo="Seu PGR está atualizado?"
        texto="Revisamos o inventário de riscos e o plano de ação da sua empresa, incluindo os riscos psicossociais."
        servico="PGR, PCMSO & LTCAT"
        botao="Avaliar meu PGR"
      />

      <Secao
        titulo="Insalubridade e periculosidade"
        fundo="surface"
        intro={<p>São adicionais pagos ao trabalhador, definidos por laudo técnico. Não substituem o controle do risco.</p>}
      >
        <GradeCards
          colunas={2}
          itens={[
            { titulo: "Insalubridade (NR-15)", texto: "Exposição a agentes nocivos acima dos limites de tolerância. Adicional de 10%, 20% ou 40%, conforme o grau." },
            { titulo: "Periculosidade (NR-16)", texto: "Atividades com inflamáveis, explosivos, energia elétrica, radiação ionizante, segurança patrimonial ou motocicleta. Adicional de 30%." },
          ]}
        />
      </Secao>

      <Secao titulo="Gerenciar riscos em 5 passos">
        <Passos
          itens={[
            { titulo: "Identifique", texto: "Levante os perigos de cada atividade e ambiente." },
            { titulo: "Avalie", texto: "Classifique cada risco por probabilidade e severidade." },
            { titulo: "Controle", texto: "Siga a hierarquia: eliminar, proteção coletiva, medidas administrativas e, por fim, EPI." },
            { titulo: "Registre", texto: "Mantenha inventário e plano de ação no PGR." },
            { titulo: "Revise", texto: "Atualize após mudanças, acidentes ou no máximo a cada dois anos." },
          ]}
        />
        <div className="mt-8">
          <AlertaESocial
            itens={[
              { evento: "S-2240", quando: "informa as condições ambientais e os agentes nocivos a que cada trabalhador está exposto", prazo: "até o dia 15 do mês seguinte ao início ou à alteração da exposição" },
            ]}
          />
        </div>
        <div className="mt-6">
          <ListaCheck
            itens={[
              "O PGR deve considerar todos os ambientes, inclusive os de prestadores de serviço.",
              "Trabalhadores devem ser consultados e informados sobre os riscos.",
            ]}
          />
        </div>
      </Secao>

      <CtaFinal
        titulo="Precisa elaborar ou revisar o PGR da sua empresa?"
        texto="A FVelloso faz o levantamento em campo, o inventário de riscos, o plano de ação e o laudo técnico."
        servico="PGR, PCMSO & LTCAT"
        botao="Solicitar orçamento de PGR"
        relacionados={[
          { label: "Prevenção de Acidentes", href: "/centro-educacional/prevencao" },
          { label: "EPIs", href: "/centro-educacional/epis" },
          { label: "Legislação e eSocial", href: "/centro-educacional/legislacao" },
          { label: "NR-01", href: "/nrs" },
        ]}
      />
    </>
  );
}
