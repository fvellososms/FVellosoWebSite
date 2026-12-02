import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import {
  CtaFaixa,
  CtaFinal,
  GradeCards,
  HeroEducacional,
  ListaCheck,
  Passos,
  Secao,
} from "@/components/Educacional";
import { CommentIcon, FileTextIcon, SearchCheckIcon, ShieldIcon, UsersIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Prevenção de Acidentes: hierarquia de controle, CIPA e CAT",
  description:
    "Tipos de acidente de trabalho, hierarquia de controle de riscos, ferramentas de prevenção (DDS, APR, PT), CIPA, SESMT e o que fazer após um acidente.",
  alternates: { canonical: "/centro-educacional/prevencao" },
};

const hierarquia = [
  { nivel: "Eliminação", texto: "Remover o perigo da atividade.", w: "w-[40%]" },
  { nivel: "Substituição", texto: "Trocar por algo menos perigoso.", w: "w-[55%]" },
  { nivel: "Proteção coletiva (EPC)", texto: "Isolar as pessoas do perigo: guarda-corpo, enclausuramento.", w: "w-[70%]" },
  { nivel: "Medidas administrativas", texto: "Procedimentos, sinalização, treinamento, rodízio.", w: "w-[85%]" },
  { nivel: "EPI", texto: "Última barreira, quando as demais não bastam.", w: "w-full" },
];

export default function PrevencaoPage() {
  return (
    <>
      <HeroEducacional
        eyebrow="NR-04 • NR-05 • Prevenção"
        titulo="Prevenção de Acidentes"
        subtitulo="Acidente de trabalho não é obra do acaso. Veja como antecipar, controlar e agir quando algo dá errado."
      />

      <Secao
        titulo="O que é acidente de trabalho"
        fundo="surface"
        intro={<p>A legislação previdenciária considera três situações:</p>}
      >
        <GradeCards
          colunas={3}
          itens={[
            { titulo: "Acidente típico", texto: "Ocorre durante o trabalho e causa lesão ou perturbação funcional." },
            { titulo: "Acidente de trajeto", texto: "Ocorre no percurso entre a residência e o local de trabalho." },
            { titulo: "Doença do trabalho", texto: "Adquirida ou agravada pelas condições em que o trabalho é realizado." },
          ]}
        />
      </Secao>

      <Secao
        titulo="Hierarquia de controle"
        intro={<p>A NR-01 define a ordem de prioridade das medidas. O EPI vem por último, não primeiro.</p>}
      >
        <Reveal className="mx-auto max-w-2xl space-y-2">
          {hierarquia.map((h, i) => (
            <div key={h.nivel} className={`mx-auto ${h.w} rounded-xl bg-brand-600 px-4 py-3 text-center text-white`} style={{ opacity: 1 - i * 0.12 }}>
              <p className="text-sm font-bold sm:text-base">{h.nivel}</p>
              <p className="hidden text-xs text-white/85 sm:block">{h.texto}</p>
            </div>
          ))}
          <p className="pt-2 text-center text-xs text-ink/80">↑ Mais eficaz &nbsp;·&nbsp; ↓ Depende mais do comportamento</p>
        </Reveal>
      </Secao>

      <Secao titulo="Ferramentas do dia a dia" fundo="surface">
        <GradeCards
          colunas={4}
          itens={[
            { titulo: "DDS", texto: "Diálogo Diário de Segurança: conversa curta antes da jornada sobre os riscos do dia.", icone: CommentIcon },
            { titulo: "APR", texto: "Análise Preliminar de Riscos: etapas da tarefa, riscos e controles, antes de executar.", icone: SearchCheckIcon },
            { titulo: "Permissão de Trabalho", texto: "Autorização formal para atividades críticas, como altura, espaço confinado e trabalho a quente.", icone: FileTextIcon },
            { titulo: "Quase-acidentes", texto: "Registrar e analisar o que quase deu errado evita o acidente real.", icone: ShieldIcon },
          ]}
        />
      </Secao>

      <Secao
        titulo="CIPA e SESMT"
        intro={<p>Duas estruturas internas previstas nas NRs, dimensionadas pelo grau de risco e pelo número de empregados.</p>}
      >
        <GradeCards
          colunas={2}
          itens={[
            { titulo: "CIPA (NR-05)", texto: "Comissão de empregados e empregador que acompanha as condições de trabalho e promove a SIPAT anual. Abaixo do mínimo, a empresa designa um responsável.", icone: UsersIcon },
            { titulo: "SESMT (NR-04)", texto: "Equipe técnica (engenheiro, técnico, médico, enfermeiro) obrigatória conforme o porte e o grau de risco.", icone: ShieldIcon },
          ]}
        />
      </Secao>

      <Secao
        titulo="Aconteceu um acidente. E agora?"
        fundo="surface"
      >
        <Passos
          itens={[
            { titulo: "Socorra", texto: "Preste os primeiros socorros e acione o SAMU (192) ou os bombeiros (193)." },
            { titulo: "Isole o local", texto: "Evite novos acidentes e preserve as evidências." },
            { titulo: "Comunique", texto: "Informe a liderança, o SESMT ou o responsável pela segurança." },
            { titulo: "Emita a CAT", texto: "Até o 1º dia útil seguinte; em caso de morte, imediatamente." },
            { titulo: "Investigue", texto: "Busque as causas raiz, não culpados." },
            { titulo: "Corrija", texto: "Implante as ações e atualize o PGR." },
          ]}
        />
      </Secao>

      <CtaFaixa
        titulo="Quer reduzir os acidentes na sua operação?"
        texto="Fazemos fiscalização de SMS em obra e treinamentos práticos com sua equipe."
        servico="Fiscalização SMS em obra"
        botao="Solicitar visita técnica"
      />

      <Secao titulo="Sinais de que a prevenção precisa de atenção">
        <ListaCheck
          itens={[
            "Os mesmos tipos de incidente se repetem.",
            "O DDS virou formalidade ou não acontece.",
            "Os treinamentos estão vencidos ou sem registro.",
            "A equipe não relata quase-acidentes por medo de punição.",
          ]}
        />
      </Secao>

      <CtaFinal
        titulo="Prevenção funciona quando sai do papel"
        texto="Treinamentos NR, DDS, inspeções e fiscalização em campo com a equipe FVelloso."
        servico="Treinamentos NR 06 / 08 / 18"
        botao="Solicitar treinamentos"
        relacionados={[
          { label: "Riscos Ocupacionais", href: "/centro-educacional/riscos" },
          { label: "EPIs", href: "/centro-educacional/epis" },
          { label: "Gestão de SST", href: "/centro-educacional/gestao" },
        ]}
      />
    </>
  );
}
