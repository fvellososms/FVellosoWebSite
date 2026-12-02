/**
 * Conteúdo das páginas /saude-mental e /saude-mental/planos.
 *
 * Valores, parceiros e o que cada plano inclui ainda são exemplos.
 * Depois de confirmá-los, troque `conteudoProvisorio` para false: o aviso
 * "Prévia" some das duas páginas.
 */
export const conteudoProvisorio = true;

/** Opção do formulário de orçamento (precisa existir em `serviceOptions`). */
export const opcaoOrcamento = "Saúde Mental no Trabalho";
export const orcamentoHref = `/orcamento?servico=${encodeURIComponent(opcaoOrcamento)}`;

export const mensagemWhatsApp = {
  agente: "Olá! Gostaria de falar com um agente sobre saúde mental.",
  individual: "Olá! Tenho interesse no Plano Individual de Saúde Mental.",
};

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=700`;

export const imagens = {
  hero: {
    src: pexels(4101143),
    alt: "Pessoa conversando com uma profissional em uma sala clara",
  },
  equipe: {
    src: pexels(3184291),
    alt: "Equipe reunida em volta de uma mesa de trabalho",
  },
  acolhimento: {
    src: pexels(5699479),
    alt: "Duas pessoas conversando em um atendimento de acolhimento",
  },
  online: {
    src: pexels(4226140),
    alt: "Pessoa participando de um atendimento por vídeo no notebook",
  },
  empresa: {
    src: pexels(3184418),
    alt: "Colegas de trabalho unindo as mãos sobre a mesa",
  },
};

export type Estatistica = { valor: string; texto: string };

export const estatisticas: Estatistica[] = [
  {
    valor: "546 mil",
    texto: "benefícios por incapacidade temporária ligados a transtornos mentais em 2025",
  },
  { valor: "+15,7%", texto: "de aumento em relação ao ano anterior" },
];

export const fonteEstatisticas = "Fonte: Ministério da Previdência Social, dados de 2025.";

export type Agente = { titulo: string; texto: string };

export const agentes: Agente[] = [
  {
    titulo: "Agente de acolhimento",
    texto: "É o primeiro contato. Escuta o que está acontecendo, sem julgamento, e orienta o próximo passo.",
  },
  {
    titulo: "Agente de SST",
    texto: "Olha para o ambiente de trabalho e leva os fatores psicossociais para a gestão de riscos da empresa.",
  },
  {
    titulo: "Agente de acompanhamento",
    texto: "Mantém contato depois do encaminhamento para saber como a pessoa está e se o apoio está funcionando.",
  },
];

export type Parceiro = {
  categoria: string;
  texto: string;
  /** Nome do parceiro. Enquanto for null, o card mostra só a categoria. */
  nome: string | null;
  /** Site do parceiro. Enquanto for null, o botão fica desativado. */
  url: string | null;
};

export const parceiros: Parceiro[] = [
  {
    categoria: "Psicoterapia",
    texto: "Psicólogos para atendimento online ou presencial.",
    nome: null,
    url: null,
  },
  {
    categoria: "Psiquiatria",
    texto: "Avaliação médica quando o caso pede acompanhamento especializado.",
    nome: null,
    url: null,
  },
  {
    categoria: "Clínicas e centros de apoio",
    texto: "Estrutura para casos que precisam de cuidado mais próximo.",
    nome: null,
    url: null,
  },
  {
    categoria: "Bem-estar",
    texto: "Atividade física, sono e hábitos que ajudam a sustentar o tratamento.",
    nome: null,
    url: null,
  },
];

export type Plano = {
  nome: string;
  publico: string;
  /** Valor mensal em reais. null = "Sob consulta". */
  preco: number | null;
  unidade: string;
  itens: string[];
  destaque?: boolean;
};

export const planoIndividual: Plano = {
  nome: "Plano Individual",
  publico: "Para o funcionário que quer cuidar da saúde mental por conta própria, mesmo que a empresa não seja cliente da FVelloso.",
  preco: 89,
  unidade: "por mês",
  itens: [
    "Acolhimento com agente interno da FVelloso",
    "Encaminhamento para a rede de parceiros",
    "Acompanhamento mensal do seu caso",
    "Atendimento sigiloso, sem relatório para o empregador",
    "Materiais de autocuidado e orientação",
  ],
};

export const planosEmpresa: Plano[] = [
  {
    nome: "Equipe",
    publico: "De 10 a 49 funcionários",
    preco: 39,
    unidade: "por funcionário/mês",
    itens: [
      "Diagnóstico de fatores psicossociais",
      "Canal de acolhimento para todos os funcionários",
      "Encaminhamento para a rede de parceiros",
      "Relatório semestral com indicadores anônimos",
    ],
  },
  {
    nome: "Empresa",
    publico: "De 50 a 199 funcionários",
    preco: 29,
    unidade: "por funcionário/mês",
    destaque: true,
    itens: [
      "Tudo do plano Equipe",
      "Integração com o PGR da empresa",
      "Relatório trimestral com plano de ação",
      "Agente de acompanhamento dedicado",
      "Duas palestras por ano para as equipes",
    ],
  },
  {
    nome: "Corporativo",
    publico: "A partir de 200 funcionários",
    preco: null,
    unidade: "proposta sob medida",
    itens: [
      "Tudo do plano Empresa",
      "Atendimento a várias unidades e obras",
      "Treinamento de lideranças",
      "Reuniões de acompanhamento com RH e SESMT",
    ],
  },
];

export const exemploEmpresa = { funcionarios: 25, plano: planosEmpresa[0] };

export const formatarPreco = (valor: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(valor);

export const perguntasFrequentes = [
  {
    pergunta: "Preciso que minha empresa contrate para ter o Plano Individual?",
    resposta:
      "Não. O Plano Individual é contratado diretamente por você, e a empresa não é informada.",
  },
  {
    pergunta: "A empresa fica sabendo do que eu conto nos atendimentos?",
    resposta:
      "Não. Nos planos para empresas, o contratante recebe apenas indicadores coletivos e anônimos. Nada do que é dito no atendimento vai para gestores ou para o RH.",
  },
  {
    pergunta: "Por que os planos para empresas começam em 10 funcionários?",
    resposta:
      "Com menos pessoas, os indicadores deixam de ser anônimos. A partir de 10 funcionários, conseguimos fazer o acompanhamento em grupo sem expor ninguém.",
  },
  {
    pergunta: "Os atendimentos com parceiros estão incluídos no valor?",
    resposta:
      "As condições variam conforme o parceiro e o plano. O agente confirma valores e cobertura com você antes de qualquer encaminhamento.",
  },
  {
    pergunta: "Esses planos ajudam a atender à NR 01?",
    resposta:
      "Os planos para empresas apoiam a identificação e o acompanhamento dos fatores psicossociais. Para incluí-los no inventário de riscos, nossa equipe trabalha junto com o PGR da empresa.",
  },
  {
    pergunta: "E se eu precisar de ajuda urgente?",
    resposta:
      "Os planos não são um serviço de emergência. Em sofrimento intenso, ligue para o CVV no 188, a qualquer hora. Em risco imediato, ligue para o SAMU no 192.",
  },
];
