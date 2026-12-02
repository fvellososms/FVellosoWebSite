import Link from "next/link";
import Logo from "@/components/Logo";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import type { SiteContent } from "@/lib/site-content";
import { whatsappLink } from "@/lib/site-content";

const navegacao = [
  { label: "Home", href: "/" },
  { label: "Sobre Nós", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Centro Educacional", href: "/centro-educacional" },
  { label: "Normas Regulamentadoras", href: "/nrs" },
  { label: "Assistente IA", href: "/assistente-ia" },
  { label: "Contato", href: "/#contato" },
  { label: "Solicitar Orçamento", href: "/orcamento" },
];

export default function Footer({ content }: { content: SiteContent }) {
  const { contact, services } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white/75">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-fv relative py-10 sm:py-14">
        <div className="grid gap-6 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
            <p className="mt-5 hidden max-w-xs text-sm leading-relaxed md:block">
              {content.company.description}
            </p>
            <div className="mt-5 flex gap-2.5">
              {[
                { href: contact.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: contact.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`FVelloso no ${label}`}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white/80 transition hover:border-brand-300 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { titulo: "Navegação", itens: navegacao },
            {
              titulo: "Soluções",
              itens: services.map((service) => ({
                label: service.title,
                href: `/servicos#${service.slug}`,
              })),
            },
          ].map(({ titulo, itens }) => (
            <nav key={titulo} aria-label={titulo}>
              {/* Celular: lista recolhível. Computador: coluna aberta. */}
              <details className="group border-y border-white/10 md:hidden">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-bold uppercase tracking-[0.16em] text-white [&::-webkit-details-marker]:hidden">
                  {titulo}
                  <span aria-hidden className="text-xl leading-none text-brand-300 transition group-open:rotate-45">+</span>
                </summary>
                <ul className="grid grid-cols-2 gap-x-4 pb-3 text-sm">
                  {itens.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex min-h-11 items-center hover:text-brand-200">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
              <div className="hidden md:block">
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
                  {titulo}
                </h3>
                <ul className="mt-5 space-y-3 text-sm">
                  {itens.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="transition hover:text-brand-200">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          ))}

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">
              Contato
            </h3>
            <ul className="mt-4 space-y-1 text-sm md:mt-5 md:space-y-3.5">
              <li className="flex min-h-11 items-center gap-3 md:min-h-0 md:items-start">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <a href={`tel:${contact.phoneHref}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 md:min-h-0 md:items-start">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <a
                  href={whatsappLink(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {contact.whatsapp}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 md:min-h-0 md:items-start">
                <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-3 md:min-h-0 md:items-start">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>
                  {contact.addressLine1}
                  <br />
                  {contact.addressLine2}
                </span>
              </li>
              <li className="flex min-h-11 items-center gap-3 md:min-h-0 md:items-start">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />
                <span>{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t md:mt-12 md:gap-3 border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} FVelloso Consultoria em SMS. Todos os direitos reservados.
          </p>
          <p>
            Segurança, Meio Ambiente e Saúde · +25 anos de mercado
          </p>
        </div>
      </div>
    </footer>
  );
}
