import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { AjudaImediata, AvisoProvisorio } from "@/components/SaudeMentalAvisos";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { getSiteContent } from "@/lib/content";
import {
  exemploEmpresa,
  formatarPreco,
  mensagemWhatsApp,
  orcamentoHref,
  perguntasFrequentes,
  planoIndividual,
  planosEmpresa,
  type Plano,
} from "@/lib/saude-mental";
import { whatsappLink } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Planos de Saúde Mental",
  description:
    "Plano individual para funcionários e planos para empresas com acompanhamento a partir de 10 funcionários.",
  alternates: { canonical: "/saude-mental/planos" },
};

function Preco({ plano }: { plano: Plano }) {
  return (
    <p>
      <span className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-navy">
        {plano.preco === null ? "Sob consulta" : formatarPreco(plano.preco)}
      </span>
      <span className="mt-1 block text-sm text-ink">{plano.unidade}</span>
    </p>
  );
}

function ListaItens({ itens }: { itens: string[] }) {
  return (
    <ul className="space-y-2.5">
      {itens.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm text-ink">
          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function PlanosSaudeMentalPage() {
  const { contact } = await getSiteContent();
  const { funcionarios, plano: planoExemplo } = exemploEmpresa;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-deep py-10 sm:py-14 text-white lg:py-20">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="container-fv relative w-full">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow text-brand-300">Planos e preços</span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white text-balance sm:text-4xl lg:text-5xl">
              Escolha o plano certo para você ou para sua empresa
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Atendimento individual para funcionários e acompanhamento coletivo
              para empresas a partir de 10 pessoas.
            </p>
            <Link
              href="/saude-mental"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-200 transition hover:text-white"
            >
              Conheça a Atenção à Saúde Mental
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <AvisoProvisorio assunto="os valores e o conteúdo dos planos" />

      {/* INDIVIDUAL */}
      <section className="bg-surface pt-10 sm:pt-14 pb-10 lg:pt-20">
        <div className="container-fv">
          <Reveal>
            <span className="eyebrow">Para o funcionário</span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Um plano só seu</h2>
          </Reveal>

          <Reveal delay={80} as="article" className="card mt-6 grid gap-8 p-6 sm:p-8 md:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <h3 className="text-xl font-bold">{planoIndividual.nome}</h3>
              <p className="mt-2 text-sm leading-relaxed">{planoIndividual.publico}</p>
              <div className="mt-5">
                <ListaItens itens={planoIndividual.itens} />
              </div>
            </div>
            <div className="flex flex-col justify-center gap-5 rounded-2xl bg-brand-50 p-6">
              <Preco plano={planoIndividual} />
              <a
                href={whatsappLink(contact, mensagemWhatsApp.individual)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Quero este plano
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EMPRESAS */}
      <section className="bg-surface pt-10 pb-12 sm:pb-20 lg:pb-28">
        <div className="container-fv">
          <Reveal>
            <span className="eyebrow">Para empresas</span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Acompanhamento a partir de 10 funcionários
            </h2>
            {planoExemplo.preco !== null && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed">
                O valor é cobrado por funcionário. Uma empresa com {funcionarios}{" "}
                pessoas no plano {planoExemplo.nome}, por exemplo, investe{" "}
                {formatarPreco(funcionarios * planoExemplo.preco)} por mês.
              </p>
            )}
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {planosEmpresa.map((plano, index) => (
              <Reveal key={plano.nome} delay={index * 90} as="article">
                <div
                  className={`card relative flex h-full flex-col p-6 sm:p-7 ${
                    plano.destaque ? "border-2 border-brand-500" : ""
                  }`}
                >
                  {plano.destaque && (
                    <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                      Recomendado
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{plano.nome}</h3>
                  <p className="mt-1 text-sm font-semibold text-brand-600">{plano.publico}</p>
                  <div className="mt-5">
                    <Preco plano={plano} />
                  </div>
                  <div className="mt-5 flex-1 border-t border-brand-50 pt-5">
                    <ListaItens itens={plano.itens} />
                  </div>
                  <Link
                    href={orcamentoHref}
                    className={`btn mt-6 ${plano.destaque ? "btn-primary" : "btn-outline"}`}
                  >
                    Solicitar orçamento
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
      <section className="bg-white py-12 sm:py-20 lg:py-28">
        <div className="container-fv max-w-3xl">
          <Reveal className="text-center">
            <span className="eyebrow">Dúvidas</span>
            <h2 className="mt-3 text-2xl font-bold text-balance sm:text-4xl">
              Perguntas frequentes
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {perguntasFrequentes.map((item) => (
              <details key={item.pergunta} className="card group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {item.pergunta}
                  <ArrowRightIcon className="h-4 w-4 shrink-0 text-brand-500 transition group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed">{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <AjudaImediata />
    </>
  );
}
