// Lista dos artigos publicados. Para incluir um novo artigo, acrescente-o aqui
// (o mais recente primeiro): ele aparece na página /artigos/, na home e na página do curso.

import { ERRATA_PULSAO_DE_MORTE } from "../data";

export type Artigo = {
  href: string;
  titulo: string;
  resumo: string;
  data: string; // AAAA-MM-DD (ou só AAAA)
  dataExtenso: string;
  autoria?: string;
  errata?: string;
  externo?: boolean; // abre em nova aba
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

// "Leia também" da página do curso: artigos do site e duas publicações que,
// na home e em /artigos/, já aparecem na lista de publicações.
export const LEIA_TAMBEM: Artigo[] = [
  ...ARTIGOS,
  {
    href: "https://pepsic.scielo.org/scielo.php?script=sci_arttext&pid=S1413-62952017000200009",
    titulo: "O caso Maura: o uso de mediadores dialógicos no setting analítico",
    autoria: "Larissa Garcia Ponce e Diana Pancini de Sá Antunes Ribeiro",
    resumo:
      "Com base na teoria da comunicação em D. W. Winnicott e Clare B. Winnicott e em um caso clínico, o artigo discute os mediadores dialógicos como recurso para favorecer a comunicação espontânea entre paciente e psicoterapeuta, conforme as necessidades específicas do paciente.",
    data: "2017",
    dataExtenso: "Cadernos de Psicanálise (Rio de Janeiro), v. 39, n. 37, jul./dez. 2017",
    externo: true,
  },
  {
    href: "/publicacoes/pulsao-de-morte-winnicott-larissa-garcia-ponce.pdf",
    titulo: "Pulsão de Morte: 100 anos depois de Freud – Donald Winnicott",
    autoria: "Larissa Garcia Ponce",
    resumo:
      "O artigo apresenta a crítica de Winnicott ao conceito de pulsão de morte e sua leitura da compulsão à repetição, do trauma e das origens da agressividade, à luz do amadurecimento emocional.",
    data: "2020",
    dataExtenso: "Revista do Instituto Psicologia em Foco, 2020",
    errata: ERRATA_PULSAO_DE_MORTE,
    externo: true,
  },
];
