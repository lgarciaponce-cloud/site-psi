import { Award, ExternalLink } from "lucide-react";
import { ACERVOS, LINKS, PUBLICATIONS } from "../data";

// Lista de publicações e bloco de acervos. Usado na home e na página /artigos/.
export default function PublicacoesLista() {
  return (
    <>
      <ol className="space-y-4 md:space-y-5">
        {PUBLICATIONS.map((pub, idx) => {
          const isLivroAutoral = pub.year === "2015";
          return (
            <li
              key={idx}
              className={`flex items-start gap-3 sm:gap-4 p-4 rounded-[12px] border transition-colors ${
                isLivroAutoral
                  ? "bg-[#ffffff] border-[#d228a7]/40 shadow-xs ring-1 ring-[#d228a7]/10"
                  : "bg-[#fcf9fb] hover:bg-[#f8f1f6] border-[#e8b4ca]/40"
              }`}
            >
              <div className="flex flex-col items-center shrink-0">
                <span className="px-2.5 py-1 bg-[#ffffff] border border-[#d228a7]/30 rounded-[8px] text-center font-bold text-[#8b4a7a] text-xs sm:text-sm shadow-2xs">
                  {pub.year}
                </span>
                {isLivroAutoral && (
                  <span className="mt-1 text-[10px] uppercase font-bold text-[#d228a7] bg-[#fbf0f8] px-1.5 py-0.5 rounded-full">
                    Livro
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="body-text text-sm sm:text-base leading-relaxed text-[#333333]">
                  {pub.text}
                  <cite className="not-italic font-semibold text-[#8b4a7a]">{pub.citation}</cite>
                  {pub.postText}
                </p>
                {pub.errata && (
                  <p className="mt-2 text-sm text-[#555555] border-l-2 border-[#d228a7] pl-3">
                    <strong className="text-[#8b4a7a]">Errata:</strong> {pub.errata}
                  </p>
                )}
                {pub.links && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {pub.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ffffff] border border-[#c084b8]/50 text-xs sm:text-[13px] font-medium text-[#8b4a7a] hover:border-[#d228a7] hover:text-[#d228a7] transition-colors focus-visible:outline-2 focus-visible:outline-[#d228a7]"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Currículo Lattes e acervos institucionais */}
      <div className="mt-8 p-5 rounded-[16px] bg-[#badbde]/30 border border-[#badbde]">
        <div className="flex items-center gap-1.5 font-semibold text-[#8b4a7a] text-sm sm:text-base">
          <Award className="w-4 h-4 text-[#d228a7] shrink-0" aria-hidden="true" />
          <span>Produção Acadêmica e Acervos Institucionais</span>
        </div>
        <p className="text-xs sm:text-sm text-[#555555] mt-0.5">
          Consulte a relação completa de publicações, pesquisas, dissertação, tese e catalogações oficiais.
        </p>
        <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
          <a href={LINKS.lattes} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>Currículo Lattes</span>
          </a>
          {ACERVOS.map((acervo) => (
            <a
              key={acervo.href}
              href={acervo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-[8px] bg-[#ffffff]/80 border border-[#c084b8]/50 text-xs sm:text-[13px] font-medium text-[#8b4a7a] hover:border-[#d228a7] hover:text-[#d228a7] transition-colors focus-visible:outline-2 focus-visible:outline-[#d228a7]"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{acervo.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
