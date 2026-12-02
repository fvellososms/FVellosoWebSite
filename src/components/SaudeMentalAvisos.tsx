import { PhoneIcon } from "@/components/icons";
import { conteudoProvisorio } from "@/lib/saude-mental";

/** Canais de ajuda imediata. Dados reais: não dependem de `conteudoProvisorio`. */
export function AjudaImediata() {
  return (
    <section className="border-b border-brand-100 bg-brand-50" aria-label="Ajuda imediata">
      <div className="container-fv flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-ink-strong">
          <strong className="font-bold text-navy">Precisa de ajuda agora?</strong>{" "}
          O CVV atende 24 horas, de graça e com sigilo. Em risco imediato, ligue
          para o SAMU.
        </p>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <a href="tel:188" className="btn btn-primary px-4 py-2.5 text-sm">
            <PhoneIcon className="h-4 w-4" />
            CVV 188
          </a>
          <a href="tel:192" className="btn btn-outline px-4 py-2.5 text-sm">
            <PhoneIcon className="h-4 w-4" />
            SAMU 192
          </a>
        </div>
      </div>
    </section>
  );
}

export function AvisoProvisorio({ assunto }: { assunto: string }) {
  if (!conteudoProvisorio) return null;

  return (
    <div className="bg-amber-50 text-amber-900" role="note">
      <p className="container-fv py-2.5 text-center text-xs font-semibold">
        Prévia: {assunto} são exemplos e ainda serão confirmados.
      </p>
    </div>
  );
}
