import React from "react";
import { ArrowRight } from "lucide-react";
import ArtigosLista from "../artigos/ArtigosLista";

// Seção "Artigos" da home: mostra os artigos mais recentes e leva ao índice /artigos/.
export const ArtigosHome: React.FC = () => (
  <section id="artigos" className="section-padding bg-[#ffffff]" aria-labelledby="artigos-heading">
    <div className="max-w-[900px] mx-auto">
      <div className="text-center mb-10">
        <h2 id="artigos-heading" className="heading-h2 uppercase tracking-wide">
          Artigos
        </h2>
        <div className="w-20 h-1 bg-[#d228a7] mx-auto mt-3 rounded-full"></div>
      </div>
      <ArtigosLista limite={3} />
      <div className="text-center mt-8">
        <a href="/artigos/" className="btn-secondary inline-flex">
          <span>Ver todos os artigos</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);
