// Lista dos artigos publicados. Para incluir um novo artigo, acrescente-o aqui
// (o mais recente primeiro): ele aparece na página /artigos/, na home e na página do curso.

export type Artigo = {
  href: string;
  titulo: string;
  resumo: string;
  data: string; // AAAA-MM-DD
  dataExtenso: string;
};

export const ARTIGOS: Artigo[] = [
  {
    href: "/artigos/manejo-clinico-winnicottiano/",
    titulo:
      "O manejo clínico winnicottiano: especificidades do trabalho psicanalítico com pacientes-limite e em quadros sintomatológicos especiais",
    resumo:
      "Diagnóstico pelo amadurecimento, análise padrão e modificada e o manejo no falso self, borderline e tendência antissocial.",
    data: "2026-11-25",
    dataExtenso: "25 de novembro de 2026",
  },
];
