import { ArrowRight, ExternalLink } from "lucide-react";
import { ARTIGOS, type Artigo } from "./lista";

// Cartões com os artigos publicados. Usado na página /artigos/, na home e na página do curso.
export default function ArtigosLista({ limite, artigos = ARTIGOS }: { limite?: number; artigos?: Artigo[] }) {
  const itens = limite ? artigos.slice(0, limite) : artigos;
  return (
    <ul className="space-y-5">
      {itens.map((a) => {
        const alvo = a.externo ? { target: "_blank", rel: "noopener noreferrer" } : {};
        const Icone = a.externo ? ExternalLink : ArrowRight;
        return (
          <li key={a.href}>
            <article className="p-5 sm:p-6 rounded-[16px] bg-[#ffffff] border border-[#e8b4ca]/60 shadow-xs hover:border-[#d228a7]/60 transition-colors">
              <p className="text-xs sm:text-sm text-[#8b4a7a] font-medium mb-2">
                <time dateTime={a.data}>{a.dataExtenso}</time>
              </p>
              <h3 className="heading-h3 mb-2">
                <a href={a.href} {...alvo} className="hover:text-[#d228a7]">
                  {a.titulo}
                </a>
              </h3>
              {a.autoria && <p className="text-sm text-[#8b4a7a] mb-2">{a.autoria}</p>}
              <p className="body-text text-sm sm:text-base mb-4">{a.resumo}</p>
              {a.errata && (
                <p className="text-sm text-[#555555] border-l-2 border-[#d228a7] pl-3 mb-4">
                  <strong className="text-[#8b4a7a]">Errata:</strong> {a.errata}
                </p>
              )}
              <a
                href={a.href}
                {...alvo}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d228a7] hover:underline"
              >
                <span>Ler o artigo</span>
                <Icone className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
