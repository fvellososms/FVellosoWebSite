import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Recolhivel from "@/components/Recolhivel";
import { AjudaImediata, AvisoProvisorio } from "@/components/SaudeMentalAvisos";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  CommentIcon,
  HeartPulseIcon,
  HourglassIcon,
  ShieldIcon,
  TargetIcon,
  UsersIcon,
} from "@/components/icons";
import { getSiteContent } from "@/lib/content";
import {
  agentes,
  estatisticas,
  fonteEstatisticas,
  formatarPreco,
  imagens,
  mensagemWhatsApp,
  parceiros,
  planoIndividual,
  planosEmpresa,
} from "@/lib/saude-mental";
import { whatsappLink } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Atenção à Saúde Mental",
  description:
    "Acolhimento com agentes internos, encaminhamento para parceiros e acompanhamento de saúde mental para funcionários e empresas.",
  alternates: { canonical: "/saude-mental" },
};

const sinais = [
  {
    Icon: HourglassIcon,
    title: "Cansaço que não passa",
    text: "O descanso do fim de semana já não recupera, e começar o dia exige um esforço enorme.",
  },
  {
    Icon: ClockIcon,
    title: "Sono desregulado",
    text: "Dificuldade para dormir, acordar no meio da noite ou passar o dia com sonolência.",
  },
  {
    Icon: CommentIcon,
    title: "Irritação frequente",
    text: "Reações desproporcionais, conflitos com colegas e pouca paciência com coisas pequenas.",
  },
  {
    Icon: UsersIcon,
    title: "Isolamento",
    text: "Evitar a equipe, os intervalos e as conversas que antes faziam parte do dia.",
  },
  {
    Icon: TargetIcon,
    title: "Falta de concentração",
    text: "Esquecer etapas, reler a mesma instrução várias vezes e demorar mais nas tarefas.",
  },
  {
    Icon: AlertTriangleIcon,
    title: "Mais erros e quase acidentes",
    text: "Em obra e indústria, a distração pesa mais: desatenção pode virar acidente.",
  },
];

const etapas = [
  {
    title: "Você entra em contato",
    text: "Fale com a nossa equipe pelo WhatsApp ou pelo canal da sua empresa.",
  },
  {
    title: "Um agente interno acolhe",
    text: "Você conversa com alguém da FVelloso, entende as opções e define o próximo passo.",
  },
  {
    title: "Encaminhamos e acompanhamos",
    text: "Quando necessário, indicamos um parceiro e seguimos em contato com você.",
  },
];

const acompanhamentoEmpresa = [
  "Diagnóstico dos fatores psicossociais de cada setor",
  "Canal de acolhimento aberto a todos os funcionários",
  "Relatórios com indicadores coletivos e anônimos",
  "Plano de ação integrado à gestão de riscos",
];

export default async function SaudeMentalPage() {
  const { contact } = await getSiteContent();
  const menorPrecoEmpresa = Math.min(
    ...planosEmpresa.flatMap((plano) => (plano.preco === null ? [] : [plano.preco])),
  );

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="grid-pattern absolute inset-0 opacity-40" />
        <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="container-fv relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <Reveal>
            <span className="eyebrow text-brand-300">Atenção à Saúde Mental</span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Cuidar da mente também é segurança do trabalho
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Acolhimento com nossos agentes internos, encaminhamento para
              parceiros especializados e acompanhamento para funcionários e
              empresas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/saude-mental/planos" className="btn btn-primary">
                Ver planos e preços
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(contact, mensagemWhatsApp.agente)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-light"
              >
                Falar com um agente
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15">
              <Image
                src={imagens.hero.src}
                alt={imagens.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <AjudaImediata />
      <AvisoProvisorio assunto="parceiros, agentes e valores" />

      {/* POR QUE IMPORTA */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="container-fv grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Por que isso importa</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Saúde mental já faz parte da gestão de riscos
            </h2>
            <p className="mt-5 text-base leading-relaxed">
              Desde 26 de maio de 2026, a{" "}
              <Link href="/nrs/nr-01" className="font-semibold text-brand-600 hover:underline">
                NR 01
              </Link>{" "}
              exige que os fatores de risco psicossociais relacionados ao
              trabalho entrem no GRO e no PGR da empresa. Sobrecarga, metas
              excessivas, assédio e falta de apoio devem ser identificados,
              avaliados e controlados como qualquer outro risco ocupacional.
            </p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {estatisticas.map((item) => (
                <div key={item.valor} className="rounded-2xl bg-brand-50 p-5">
                  <dt className="font-[family-name:var(--font-display)] text-3xl font-extrabold text-brand-700">
                    {item.valor}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-strong">
                    {item.texto}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-ink/80">{fonteEstatisticas}</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image
                src={imagens.equipe.src}
                alt={imagens.equipe.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SINAIS */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28">
        <div className="container-fv">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Fique atento</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Sinais que merecem uma conversa
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Eles não são um diagnóstico. Se você percebe alguns deles em você
              ou em um colega, vale procurar apoio.
            </p>
          </Reveal>

          <Recolhivel fundo="from-surface" altura="max-h-[24rem]" rotulo="Ver todos os sinais">
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sinais.map(({ Icon, title, text }, index) => (
              <Reveal
                key={title}
                delay={index * 60}
                as="article"
                className="card h-full p-5 sm:p-6"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-bold sm:mt-4">{title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed">{text}</p>
              </Reveal>
            ))}
          </div>
          </Recolhivel>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="container-fv">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Como funciona</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Do primeiro contato ao acompanhamento
            </h2>
          </Reveal>

          <ol className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {etapas.map((etapa, index) => (
              <Reveal key={etapa.title} delay={index * 90} as="li" className="card h-full p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{etapa.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{etapa.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* AGENTES INTERNOS */}
      <section id="agentes" className="scroll-mt-28 bg-surface py-12 sm:py-20 lg:py-28">
        <div className="container-fv grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image
                src={imagens.acolhimento.src}
                alt={imagens.acolhimento.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow">Agentes internos</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Alguém da FVelloso para conversar com você
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Nossos agentes conhecem a rotina de obra e indústria. Eles fazem o
              primeiro atendimento e ficam por perto durante todo o processo.
            </p>
            <ul className="mt-6 space-y-3">
              {agentes.map((agente) => (
                <li key={agente.titulo} className="card flex gap-3.5 p-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <HeartPulseIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold">{agente.titulo}</h3>
                    <p className="mt-1 text-sm leading-relaxed">{agente.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* PARCEIROS */}
      <section id="parceiros" className="scroll-mt-28 bg-white py-12 sm:py-20 lg:py-28">
        <div className="container-fv">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">Rede de parceiros</span>
              <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
                Quando o caso pede um especialista
              </h2>
              <p className="mt-4 text-base leading-relaxed">
                Os agentes não substituem psicólogos e médicos. Quando é preciso
                um atendimento especializado, encaminhamos você para um de
                nossos parceiros, online ou presencial.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={imagens.online.src}
                  alt={imagens.online.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Recolhivel altura="max-h-[24rem]" rotulo="Ver todos os parceiros">
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {parceiros.map((parceiro, index) => (
              <Reveal
                key={parceiro.categoria}
                delay={index * 70}
                as="article"
                className="card flex h-full flex-col p-5 sm:p-6"
              >
                <h3 className="text-lg font-bold">{parceiro.categoria}</h3>
                {parceiro.nome && (
                  <p className="mt-1 text-sm font-semibold text-brand-600">
                    {parceiro.nome}
                  </p>
                )}
                <p className="mt-2 flex-1 text-sm leading-relaxed">{parceiro.texto}</p>
                {parceiro.url ? (
                  <a
                    href={parceiro.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline mt-5 px-4 py-2.5 text-sm"
                  >
                    Ir para o parceiro
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="mt-5 inline-flex items-center justify-center rounded-full bg-surface px-4 py-2.5 text-sm font-semibold text-ink/70">
                    Em breve
                  </span>
                )}
              </Reveal>
            ))}
          </div>
          </Recolhivel>
        </div>
      </section>

      {/* EMPRESAS */}
      <section className="relative overflow-hidden bg-navy py-12 sm:py-20 lg:py-28">
        <div className="grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="container-fv relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15">
              <Image
                src={imagens.empresa.src}
                alt={imagens.empresa.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
              Para empresas
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white text-balance sm:text-4xl">
              Acompanhamento a partir de 10 funcionários
            </h2>
            <ul className="mt-6 space-y-3">
              {acompanhamentoEmpresa.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-white/85">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-400/25 text-brand-200">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3 rounded-2xl bg-white/10 p-4 text-sm text-white/85">
              <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-200" />
              <p>
                O sigilo vem primeiro: a empresa vê indicadores do grupo, nunca
                o que cada pessoa contou.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PLANOS */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28">
        <div className="container-fv">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Planos</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Para quem trabalha e para quem emprega
            </h2>
          </Reveal>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {[
              {
                title: "Para o funcionário",
                text: "Plano individual, contratado direto por você e com total sigilo.",
                price: `${formatarPreco(planoIndividual.preco ?? 0)} ${planoIndividual.unidade}`,
              },
              {
                title: "Para empresas",
                text: "Acompanhamento coletivo para equipes a partir de 10 funcionários.",
                price: `A partir de ${formatarPreco(menorPrecoEmpresa)} por funcionário/mês`,
              },
            ].map((plano, index) => (
              <Reveal key={plano.title} delay={index * 90} as="article">
                <Link
                  href="/saude-mental/planos"
                  className="card group flex h-full flex-col p-5 sm:p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                >
                  <h3 className="text-xl font-bold">{plano.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed">{plano.text}</p>
                  <p className="mt-5 font-bold text-brand-700">{plano.price}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                    Ver detalhes
                    <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
