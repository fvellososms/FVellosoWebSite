import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import {
  CtaFaixa,
  CtaFinal,
  GradeCards,
  HeroEducacional,
  ListaCheck,
  Secao,
} from "@/components/Educacional";
import { CertificateIcon, FileTextIcon, HourglassIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Gestão de SST: documentos obrigatórios, indicadores e ISO 45001",
  description:
    "Como estruturar a gestão de Segurança e Saúde no Trabalho: ciclo PDCA, documentos obrigatórios, indicadores, controle de vencimentos, terceirizadas e ISO 45001.",
  alternates: { canonical: "/centro-educacional/gestao" },
};

const pdca = [
  { l: "P", t: "Planejar", d: "Identificar riscos e definir metas e ações." },
  { l: "D", t: "Executar", d: "Implantar controles, treinar e comunicar." },
  { l: "C", t: "Verificar", d: "Inspecionar, medir indicadores e auditar." },
  { l: "A", t: "Agir", d: "Corrigir desvios e melhorar o processo." },
];

export default function GestaoPage() {
  return (
    <>
      <HeroEducacional
        eyebrow="NR-01 • ISO 45001 • Gestão"
        titulo="Gestão de Segurança e Saúde no Trabalho"
        subtitulo="Segurança que funciona é segurança gerenciada: documentos em dia, indicadores medidos e melhoria contínua."
      />

      <Secao
        titulo="O ciclo PDCA aplicado à segurança"
        fundo="surface"
        intro={<p>Um sistema de gestão transforma ações isoladas em um processo que se repete e melhora.</p>}
      >
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {pdca.map((p, i) => (
            <Reveal key={p.l} delay={i * 60} className="card bg-white p-4 sm:p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">{p.l}</span>
              <h3 className="mt-3 font-bold text-navy">{p.t}</h3>
              <p className="mt-1 text-sm text-ink">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </Secao>

      <Secao
        titulo="Documentos obrigatórios"
        intro={<p>Os principais registros cobrados em fiscalizações e auditorias de contratantes.</p>}
      >
        <div className="grid gap-x-10 gap-y-2.5 md:grid-cols-2">
          <ListaCheck
            itens={[
              <><strong className="text-navy">PGR</strong> — inventário de riscos e plano de ação (NR-01)</>,
              <><strong className="text-navy">PCMSO</strong> — controle médico e ASOs (NR-07)</>,
              <><strong className="text-navy">LTCAT</strong> — laudo para fins previdenciários</>,
              <><strong className="text-navy">Ordens de serviço</strong> ou informação dos riscos ao trabalhador</>,
            ]}
          />
          <ListaCheck
            itens={[
              <><strong className="text-navy">Fichas de EPI</strong> — registro de entrega (NR-06)</>,
              <><strong className="text-navy">Certificados de treinamento</strong> com conteúdo e carga horária</>,
              <><strong className="text-navy">Atas da CIPA</strong> ou designação do responsável (NR-05)</>,
              <><strong className="text-navy">Laudos específicos</strong> — insalubridade, periculosidade, elétrica (NR-10)</>,
            ]}
          />
        </div>
      </Secao>

      <CtaFaixa
        titulo="Falta algum documento?"
        texto="Fazemos uma auditoria documental e entregamos a lista do que precisa ser regularizado."
        servico="Consultoria em SMS"
        botao="Solicitar auditoria"
      />

      <Secao
        titulo="Indicadores que valem acompanhar"
        fundo="surface"
        intro={<p>Calculados conforme a ABNT NBR 14280, com base nas horas-homem trabalhadas (HHT).</p>}
      >
        <GradeCards
          colunas={4}
          compacto
          itens={[
            { titulo: "Taxa de frequência", texto: "Nº de acidentes × 1.000.000 ÷ HHT." },
            { titulo: "Taxa de gravidade", texto: "Dias perdidos e debitados × 1.000.000 ÷ HHT." },
            { titulo: "Dias sem acidente", texto: "Indicador simples e visível para toda a equipe." },
            { titulo: "Treinamentos válidos", texto: "% da equipe com reciclagens em dia." },
          ]}
        />
      </Secao>

      <Secao titulo="Controle de vencimentos e terceirizadas">
        <GradeCards
          colunas={3}
          itens={[
            { titulo: "Vencimentos", texto: "Reciclagens de NR, ASOs periódicos e CAs dos EPIs vencem em datas diferentes. Uma planilha ou sistema com alertas evita surpresas.", icone: HourglassIcon },
            { titulo: "Terceirizadas", texto: "A contratante também responde pelas condições de segurança dos terceirizados (Lei 6.019/74). Exija PGR, PCMSO, ASOs, fichas de EPI e certificados antes do início dos serviços.", icone: UsersIcon },
            { titulo: "Auditoria periódica", texto: "Confira a documentação das contratadas em campo, não só na entrada da obra.", icone: FileTextIcon },
          ]}
        />
      </Secao>

      <Secao
        titulo="ISO 45001: quando vale a pena?"
        fundo="surface"
        intro={
          <>
            <p>
              É a norma internacional de sistemas de gestão de SST, publicada em 2018. A certificação é
              voluntária, mas costuma ser exigida por grandes contratantes e em licitações.
            </p>
            <p className="flex items-start gap-2">
              <CertificateIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              Para quem já cumpre as NRs, a ISO 45001 organiza o que existe em um sistema auditável.
            </p>
          </>
        }
      />

      <CtaFinal
        titulo="Quer estruturar a gestão de SST da sua empresa?"
        texto="Diagnóstico, documentação, indicadores e acompanhamento contínuo com a consultoria FVelloso."
        servico="Consultoria em SMS"
        botao="Solicitar consultoria"
        relacionados={[
          { label: "Riscos Ocupacionais", href: "/centro-educacional/riscos" },
          { label: "Legislação e eSocial", href: "/centro-educacional/legislacao" },
          { label: "Prevenção de Acidentes", href: "/centro-educacional/prevencao" },
        ]}
      />
    </>
  );
}
