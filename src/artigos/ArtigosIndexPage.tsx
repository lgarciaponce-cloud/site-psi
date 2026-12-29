import { ArrowLeft } from "lucide-react";
import PublicacoesLista from "../components/PublicacoesLista";
import ArtigosLista from "./ArtigosLista";

// Página /artigos/: artigos do site e publicações acadêmicas.
export default function ArtigosIndexPage() {
  return (
    <div className="antialiased bg-[#f7e9e0] text-[#333333] min-h-screen">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-[#badbde] bg-[#DCEDF8]/95 backdrop-blur-sm py-2">
        <div className="max-w-[1120px] mx-auto px-4 flex items-center justify-between gap-3">
          <a href="/" aria-label="Larissa Ponce - Início">
            <img
              src="/logo-oficial.png"
              alt="Larissa Ponce - Psicanálise Winnicottiana e Psicologia"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>
          <nav aria-label="Navegação" className="flex items-center gap-4">
            <a
              href="/curso-psicanalise-winnicottiana/"
              className="hidden md:inline text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]"
            >
              Imersão Winnicottiana
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar ao site</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="section-padding">
        <div className="max-w-[880px] mx-auto">
          <h1 className="heading-h2 uppercase tracking-wide text-center">Artigos e Publicações</h1>
          <div className="w-20 h-1 bg-[#d228a7] mx-auto mt-3 mb-6 rounded-full"></div>
          <p className="body-text text-center max-w-[65ch] mx-auto mb-10">
            Textos de Larissa Garcia Ponce sobre a psicanálise winnicottiana: a Teoria do Amadurecimento
            Emocional, o diagnóstico e o manejo clínico. A página reúne também seu livro, capítulos e artigos em revistas.
          </p>

          <section aria-labelledby="artigos-heading">
            <h2 id="artigos-heading" className="heading-h3 mb-5">
              Artigos do site
            </h2>
            <ArtigosLista />
          </section>

          <section id="publicacoes" className="mt-12 md:mt-16" aria-labelledby="publicacoes-heading">
            <h2 id="publicacoes-heading" className="heading-h3 mb-5">
              Publicações
            </h2>
            <PublicacoesLista />
          </section>
        </div>
      </main>

      <footer className="bg-[#DCEDF8] border-t border-[#badbde]">
        <div className="max-w-[1120px] mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <a href="/" className="text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
            larissaponce.com.br
          </a>
          <p className="text-xs sm:text-sm text-[#333333]/90 font-medium">
            © 2026 Larissa Ponce | Psicanálise Winnicottiana | Psicologia. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
