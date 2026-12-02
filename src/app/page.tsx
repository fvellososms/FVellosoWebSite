import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import InstagramCarousel from "@/components/InstagramCarousel";
import Reveal from "@/components/Reveal";
import StatsBand from "@/components/StatsBand";
import logoFvelloso from "@/assets/images/fvellosologosemtitulo.png";
import {
  ArrowRightIcon,
  CheckIcon,
  HeartPulseIcon,
  LeafIcon,
  ShieldIcon,
} from "@/components/icons";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

const LINKEDIN_EMPRESA = "https://www.linkedin.com/company/fvellososms/";

type PillarItem = {
  label: string;
  slug?: string;
  /** Destino fora de /servicos. Sem ele, o link usa `/servicos#slug`. */
  href?: string;
  novo?: boolean;
};

const smsPillars: {
  title: string;
  icon: typeof ShieldIcon;
  text: string;
  items: PillarItem[];
}[] = [
  {
    title: "Segurança",
    icon: ShieldIcon,
    text: "Prevenção de acidentes e conformidade com as NRs, do planejamento à fiscalização em campo.",
    items: [
      { label: "Fiscalização SMS", slug: "fiscalizacao-sms" },
      { label: "Treinamentos NR", slug: "treinamentos-nr" },
      { label: "Guia Completo de Segurança", slug: "guia-seguranca" },
      { label: "Soluções Tecnológicas", slug: "solucoes-tecnologicas" },
    ],
  },
  {
    title: "Meio Ambiente e Emergências",
    icon: LeafIcon,
    text: "Gestão integrada de SMS e preparação para responder a sinistros, vazamentos e situações de emergência.",
    items: [
      { label: "Consultoria em SMS", slug: "consultoria-sms" },
      { label: "Plano de Atendimento a Emergências", slug: "pae" },
      { label: "Rotas de Fuga e Sinalização (NR 23)", slug: "rotas-de-fuga" },
    ],
  },
  {
    title: "Saúde",
    icon: HeartPulseIcon,
    text: "Programas de saúde ocupacional, laudos técnicos e envio dos eventos de SST ao eSocial.",
    items: [
      { label: "PGR — Gerenciamento de Riscos", slug: "pgr-pcmso" },
      { label: "PCMSO e ASOs", slug: "pgr-pcmso" },
      { label: "LTCAT e Laudos de Insalubridade", slug: "pgr-pcmso" },
      { label: "Atenção à Saúde Mental", href: "/saude-mental", novo: true },
    ],
  },
];

export default async function HomePage() {
  const content = await getSiteContent();
  const { hero, about, stats, contact, instagramPosts, instagramFeed } =
    content;

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-navy-deep/88" />
        <div className="grid-pattern absolute inset-0 opacity-50" />

        <div className="container-fv relative grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:py-28">
          <div>
            <Reveal delay={80}>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.08] text-white text-balance sm:text-5xl lg:text-[3.4rem]">
                {hero.title}{" "}
                <span className="bg-gradient-to-r from-brand-200 to-brand-400 bg-clip-text text-transparent">
                  {hero.highlight}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/orcamento" className="btn btn-primary">
                  Solicitar Orçamento
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <ul className="mt-10 flex flex-wrap gap-2.5">
                {hero.badges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-semibold text-white/85"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.08] p-7 backdrop-blur-md sm:p-8">
              <h2 className="text-xl font-bold text-white">
                Por que escolher a FVelloso?
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  "Equipe técnica com vivência real de canteiro e indústria",
                  "Documentação legal pronta para auditorias e eSocial",
                  "Treinamentos práticos com certificação e controle de validade",
                  "Relatórios de fiscalização com evidências fotográficas",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-white/85">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-400/25 text-brand-200">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-2xl bg-white/10 p-4 text-sm">
                <p className="font-semibold text-white">
                  Diagnóstico inicial sem custo
                </p>
                <p className="mt-1 text-white/70">
                  Avaliamos o cenário atual da sua empresa e indicamos as
                  prioridades de adequação.
                </p>
                <Link
                  href="/orcamento"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-200 transition hover:text-white"
                >
                  Quero meu diagnóstico
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEÇÃO 2 — SOBRE A EMPRESA + PERFIL & PUBLICAÇÃO DO INSTAGRAM */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28">
        <div className="container-fv grid items-start gap-6 sm:gap-10 lg:grid-cols-12">
          {/* Apresentação + Card de Perfil do Instagram */}
          <Reveal className="flex flex-col gap-4 sm:gap-6 lg:col-span-6">
            <div>
              <span className="eyebrow">Acompanhe nosso trabalho</span>
              <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
                {about.title}
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-ink-strong">
                {about.lead}
              </p>
              <p className="mt-4 text-base leading-relaxed">
                {about.paragraphs[0]}
              </p>
            </div>

            {/* Card oficial do Perfil do Instagram */}
            <div className="card overflow-hidden border border-brand-100 bg-white p-4 shadow-soft sm:p-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-0.5">
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
                      <Image
                        src={logoFvelloso}
                        alt="Logo FVelloso"
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  </div>
                  <div>
                    <a
                      href="https://www.instagram.com/fvelloso.sms/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-wrap items-center gap-1.5 font-bold text-navy hover:text-brand-600"
                    >
                      @fvelloso.sms
                      <span className="inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                        Perfil Oficial
                      </span>
                    </a>
                    <p className="text-xs text-ink/80">
                      FVelloso · Consultoria em SMS
                    </p>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/fvelloso.sms/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center h-11 gap-1.5 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] px-4 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                >
                  Seguir no Instagram
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-4 hidden text-xs leading-relaxed text-ink sm:block">
                Consultoria em Segurança, Meio Ambiente e Saúde · Treinamentos NR
                06, NR 12 e NR 18 · PGR &amp; PCMSO · Fiscalização em obras e
                indústrias.
              </p>
            </div>

            {/* Card do Perfil do LinkedIn */}
            <div className="card overflow-hidden border border-brand-100 bg-white p-4 shadow-soft sm:p-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#0A66C2] p-0.5">
                    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
                      <Image
                        src={logoFvelloso}
                        alt="Logo FVelloso"
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  </div>
                  <div>
                    <a
                      href={LINKEDIN_EMPRESA}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-wrap items-center gap-1.5 font-bold text-navy hover:text-brand-600"
                    >
                      FVelloso
                      <span className="inline-block rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                        Página Oficial
                      </span>
                    </a>
                    <p className="text-xs text-ink/80">
                      LinkedIn · Consultoria em SMS
                    </p>
                  </div>
                </div>

                <a
                  href={LINKEDIN_EMPRESA}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center h-11 gap-1.5 rounded-full bg-[#0A66C2] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#004182]"
                >
                  Seguir no LinkedIn
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-4 hidden text-xs leading-relaxed text-ink sm:block">
                Novidades, projetos e conteúdos técnicos sobre Segurança, Meio
                Ambiente e Saúde no Trabalho.
              </p>
            </div>
          </Reveal>

          {/* Caixa de Publicação do Instagram Embedada em Carrossel */}
          <Reveal delay={120} className="lg:col-span-6">
            <InstagramCarousel posts={instagramPosts} feed={instagramFeed} />
          </Reveal>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="solucoes" className="scroll-mt-28 bg-white py-12 sm:py-20 lg:py-28">
        <div className="container-fv">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Nossas soluções</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Serviços completos de Segurança, Meio Ambiente e Saúde
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Do diagnóstico à execução em campo, cuidamos de toda a jornada de
              conformidade da sua empresa.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {smsPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={index * 90}
                  as="article"
                  className="card flex h-full flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed">
                    {pillar.text}
                  </p>
                  <ul className="mt-5 flex-1 space-y-1 border-t border-brand-50 pt-4">
                    {pillar.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href ?? `/servicos#${item.slug}`}
                          className="group flex items-center justify-between gap-3 rounded-lg py-2 text-sm font-semibold text-navy transition hover:text-brand-600"
                        >
                          <span className="flex flex-wrap items-center gap-2">
                            {item.label}
                            {item.novo && (
                              <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                                Novo
                              </span>
                            )}
                          </span>
                          <ArrowRightIcon className="h-4 w-4 shrink-0 text-brand-500 transition group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12 text-center">
            <Link href="/servicos" className="btn btn-primary">
              Conheça todas as soluções
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="relative overflow-hidden bg-navy py-10 sm:py-16 lg:py-20">
        <div className="grid-pattern absolute inset-0 opacity-60" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="container-fv relative">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">
              Credibilidade
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white text-balance sm:text-4xl">
              Números que traduzem 25 anos de estrada
            </h2>
          </Reveal>
          <StatsBand stats={stats} />
        </div>
      </section>



      {/* CONTATO */}
      <ContactSection contact={contact} />
    </>
  );
}
