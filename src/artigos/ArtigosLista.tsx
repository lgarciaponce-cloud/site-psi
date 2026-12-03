import { ArrowRight } from "lucide-react";
import { ARTIGOS } from "./lista";

// Cartões com os artigos publicados. Usado na página /artigos/, na home e na página do curso.
export default function ArtigosLista({ limite }: { limite?: number }) {
  const itens = limite ? ARTIGOS.slice(0, limite) : ARTIGOS;
  return (
    <ul className="space-y-5">
      {itens.map((a) => (
        <li key={a.href}>
          <article className="p-5 sm:p-6 rounded-[16px] bg-[#ffffff] border border-[#e8b4ca]/60 shadow-xs hover:border-[#d228a7]/60 transition-colors">
            <p className="text-xs sm:text-sm text-[#8b4a7a] font-medium mb-2">
              <time dateTime={a.data}>{a.dataExtenso}</time>
            </p>
            <h3 className="heading-h3 mb-2">
              <a href={a.href} className="hover:text-[#d228a7]">
                {a.titulo}
              </a>
            </h3>
            <p className="body-text text-sm sm:text-base mb-4">{a.resumo}</p>
            <a
              href={a.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#d228a7] hover:underline"
            >
              <span>Ler o artigo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        </li>
      ))}
    </ul>
  );
}
