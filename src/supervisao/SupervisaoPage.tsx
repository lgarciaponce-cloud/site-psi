import React from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { LINKS } from "../data";
const fotoSupervisao = "/larissa-sorrindo-escrevendo.jpg";

// Página de supervisão winnicottiana, pensada para busca (Google) e IAs.
// O FAQ é repetido como JSON-LD em supervisao-winnicottiana/index.html:
// ao mudar uma pergunta aqui, mude lá também.

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Quais são as modalidades de supervisão?",
    a: "Individual e em grupo, ambas online, pelo Zoom.",
  },
  {
    q: "Como funciona a supervisão em grupo?",
    a: "Cada grupo tem três participantes. Os encontros são quinzenais, duram 1 hora e acontecem pelo Zoom. Em cada encontro, uma pessoa apresenta um caso para discussão. Geralmente são dois encontros por mês e, excepcionalmente, três.",
  },
  {
    q: "Quem participa dos grupos?",
    a: "Os grupos são mistos, compostos por psicólogos e psicanalistas que atendem pessoas de todas as faixas etárias. Mesmo quando não apresenta um caso, cada participante aprende acompanhando as situações compartilhadas pelos colegas.",
  },
  {
    q: "Quanto custa a supervisão?",
    a: "Na supervisão em grupo, o valor do encontro é dividido entre os três participantes. Valores e horários disponíveis são informados pelo WhatsApp.",
  },
  {
    q: "Quem conduz a supervisão?",
    a: "Larissa Garcia Ponce, psicóloga (CRP 08/24725), doutora e mestre em Psicologia Clínica pela PUC-SP e psicanalista winnicottiana filiada ao IBPW e à IWA. Há mais de dez anos realiza supervisão clínica individual e em grupo e já acompanhou mais de 120 profissionais.",
  },
];

// Depoimentos de supervisionandos, transcritos do destaque "Supervisão" do
// Instagram (@larissaponcepsi), com correção apenas de erros de digitação.
const DEPOIMENTOS: { nome: string; descricao?: string; foto: string; texto: string }[] = [
  {
    nome: "Amanda Lívia",
    descricao: "Psicóloga",
    foto: "/supervisao/amanda-livia.jpg",
    texto: "Oi Lari, boa noite! Gostaria de retornar a você sobre o efeito da supervisão com ênfase em Winnicott nos meus atendimentos. O encontro ampliou meu olhar e lançou luz a pontes que necessitavam serem trabalhados na contratransferência, dessa forma, foi possível abrir brechas nas sessões para o espontâneo e o novo surgirem, agradeço! E até a próxima supervisão.",
  },
  {
    nome: "Amanda Amancio",
    descricao: "Psicóloga",
    foto: "/supervisao/amanda-amancio.jpg",
    texto: "As supervisões fazem diferença significativa na minha prática profissional e a Larissa, com seu domínio da teoria e técnica Winnicottiana, de forma acolhedora, responsável e acessível tem me auxiliado muito; ampliando meu olhar acerca dos casos e trazendo segurança diante dos desafios e dificuldades da prática clínica. Recomendo muito o trabalho dela!",
  },
  {
    nome: "Veronica Sued",
    descricao: "Psicóloga",
    foto: "/supervisao/veronica-sued.jpg",
    texto: "As supervisões com a Dra. Larissa me possibilitam trazer novas explorações de hipóteses e manejos sobre os casos discutidos, e tem me ajudado bastante no dia a dia da clínica! Fora a excelente didática que preciso ressaltar aqui, articulando sempre teoria e prática, isso faz toda a diferença! Feliz por participar das supervisões, e que muitos possam ter este privilégio de tê-la como supervisora!",
  },
  {
    nome: "Amanda C. Rodrigues",
    descricao: "Psicóloga",
    foto: "/supervisao/amanda-c-rodrigues.jpg",
    texto: "Faço supervisão com a Larissa desde 2019, assim que comecei atuar em clínica particular. As supervisões sempre repletas de espontaneidade e conteúdo. Atualmente trabalho com demandas complexas de saúde mental no SUS e através das supervisões e orientações me sinto mais segura, além de ampliar meu olhar para as possibilidades de manejo. Me sinto muito à vontade para relatar os casos clínicos! Excelente profissional, indico para os colegas psis com toda certeza!",
  },
  {
    nome: "Amabili Raniero",
    descricao: "Psicóloga",
    foto: "/supervisao/amabili-raniero.jpg",
    texto: "Cheguei um pouco resistente ao grupo por ter tido uma experiência anterior desagradável, mas o grupo se mostrou completamente diferente. Você é muito didática e acolhedora. Cada supervisão é uma aula maravilhosa. Agradeço a oportunidade de ter você para orientar meu trabalho no consultório, me sinto muito amparada. Você é muito disponível em todos os sentidos e isso faz total diferença. Parabéns pela profissional que você é, é realmente uma inspiração.",
  },
  {
    nome: "Lidiane Coutinho",
    descricao: "Psicóloga",
    foto: "/supervisao/lidiane-coutinho.jpg",
    texto: "O processo de supervisão com a professora Larissa é muito construtivo e dinâmico possibilitando ao supervisionado aprimoramento em cada caso da teoria e técnica winnicottiana. Considero uma supervisão muito completa e a professora/supervisora Larissa demonstra domínio e responsabilidade, trazendo reflexões pertinentes para entender o funcionamento dos pacientes nas supervisões.",
  },
  {
    nome: "Maria F. Pitarelo",
    descricao: "Psicóloga",
    foto: "/supervisao/maria-f-pitarelo.jpg",
    texto: "A supervisão se tornou essencial na minha prática clínica. A Larissa é didática, acolhedora e tem o domínio sobre a teoria de Winnicott. Com o auxílio dela, consigo enxergar a teoria dentro da prática, perceber melhor as minúcias e aprender questões mais complexas referentes à personalidade dos pacientes, ligadas ao processo de amadurecimento, podendo intervir e manejar da forma correta. E por ser em grupo, enriquece ainda mais pois também aprendo com os casos das colegas.",
  },
  {
    nome: "Vaneila Buaszik",
    descricao: "Psicóloga",
    foto: "/supervisao/vaneila-buaszik.jpg",
    texto: "A Lari é uma profissional extremamente ética, humana e acessível. Faço parte do grupo de supervisão há mais de um ano e esse espaço enriquece e amplia minha prática clínica. Além disso, por ser uma pessoa muito acolhedora, fico à vontade para compartilhar meu trabalho. Só tenho a agradecer o suporte cuidadoso e as contribuições, especialmente nos casos mais desafiadores.",
  },
  {
    nome: "Fernanda Alberici",
    descricao: "Psicóloga",
    foto: "/supervisao/fernanda-alberici.jpg",
    texto: "Meu primeiro contato com a Larissa foi através de um curso sobre a Teoria do Amadurecimento Emocional de Winnicott. Depois do curso percebi uma mudança na minha visão da clínica e iniciei supervisão com ela! Sempre atenciosa aos detalhes, tem uma escuta muito sensível e tem me ajudado a amadurecer como terapeuta. Disponibiliza materiais complementando o que orienta em supervisão e não tenho dúvidas de como tenho evoluído com sua ajuda!",
  },
  {
    nome: "Pâmela Nakagawa",
    descricao: "Psicóloga",
    foto: "/supervisao/pamela-nakagawa.jpg",
    texto: "Sou psicóloga clínica há quase dois anos e nesse curto percurso sempre achei necessário ter supervisão! Faço supervisão com a Larissa desde março de 2023 e me surpreendeu positivamente como ela une a teoria com a prática clínica nos ajudando a pensar no melhor caminho para nós e para o paciente. Com a supervisão me sinto acolhida e segura para trazer dúvidas, anseios e inseguranças, que são normais nesse começo! A Larissa é uma excelente supervisora e muito competente naquilo que faz!",
  },
  {
    nome: "Gabriela de Deus Nunes",
    descricao: "Psicóloga e Psicanalista",
    foto: "/supervisao/gabriela-de-deus-nunes.jpg",
    texto: "A supervisão tem sido um espaço tão importante no meu percurso na clínica!\n\nSaio de cada encontro com novas reflexões, aprendizados e, principalmente, com um olhar mais sensível e aprofundado sobre aquilo que acontece no processo terapêutico. É muito especial poder contar com uma supervisora tão competente teoricamente e com prática de anos, que nos ajuda a sustentar as dúvidas, construir possibilidades e novos caminhos diante dos desafios da clínica.\n\nSou muito grata por essa troca e por tudo que esse espaço tem contribuído para minha prática!",
  },
  {
    nome: "Patrícia Leite",
    descricao: "Psicóloga",
    foto: "/supervisao/patricia-leite.jpg",
    texto: "Uma profissional brilhante, ética, acessível e acolhedora. Além da sua formação impecável e domínio teórico (mestrado, doutorado, docência na pós-graduação em Psicanálise Winnicottiana), ela conduz os encontros de supervisão clínica com muita humildade, leveza e bom humor. Foi uma presença fundamental na minha transição de carreira para a psicologia e fazer supervisão com ela transformou minha segurança na prática clínica. Sou muito grata a Larissa Ponce por toda a troca! Recomendo de olhos fechados para quem procura uma psicóloga e supervisora comprometida.",
  },
  {
    nome: "Sheyla Caroline",
    descricao: "Psicóloga",
    foto: "/supervisao/sheyla-caroline.jpg",
    texto: "Tenho adorado a experiência de supervisão em grupo com a Larissa.\n\nEla reúne conhecimento teórico, sensibilidade clínica e um manejo muito cuidadoso, tudo isso com leveza e bom humor. Recomendo.",
  },
  {
    nome: "Fernanda Valentim",
    descricao: "Psicóloga e Mestre em Psicologia Clínica e da Saúde",
    foto: "/supervisao/fernanda-valentim.jpg",
    texto: "Há mais de um ano que tenho supervisões com a Larissa. Particularmente e profissionalmente falando, as supervisões com ela vão muito além da base dos conceitos teóricos e clínicos, existe um espaço verdadeiro e seguro para a troca entre pares, acolhimento e um olhar cuidadoso não só para os casos que apresentamos, mas também com os próprios profissionais.",
  },  {
    nome: "Sarah Pontes",
    descricao: "Psicóloga, Pós-graduada em Psicoterapia Psicanalítica Contemporânea",
    foto: "/supervisao/sarah-pontes.jpg",
    texto: "Conheci a Larissa através da Pós-graduação e me identifiquei com o jeito espontâneo e leve dela nas aulas e nas supervisões, iniciar a supervisão em grupo à parte foi o melhor passo que eu dei em 2026 no quesito profissional, isso porque consigo enxergar o caso clínico para além da abordagem apenas. O que a Larissa proporciona vai de um olhar teórico a um olhar humanizado e empático, com certeza fez toda a diferença na minha carreira!!!",
  },
  {
    nome: "Lara Praxedes Brandão",
    descricao: "Psicóloga",
    foto: "/supervisao/lara-praxedes-brandao.jpg",
    texto: "Conheci a Larissa durante a pós-graduação em Psicanálise Winnicottiana da PUC-PR e me encantei com sua forma de transmitir a psicanálise winnicottiana. Foi a partir dessa experiência que comecei a fazer supervisão com ela e sinto que tanto minha clínica quanto minha escuta se transformaram.\n\nA supervisão tem me possibilitado construir uma prática mais sensível, sustentada teórica e eticamente, além de me convidar a estar cada vez mais atenta às nuances e particularidades de cada caso. Tem sido uma experiência muito enriquecedora, que contribui não apenas para ampliar meus conhecimentos, mas também para me sentir uma profissional mais segura e preparada.",
  },
  {
    nome: "Karine Medeiros",
    descricao: "Psicóloga",
    foto: "/supervisao/karine-medeiros.jpg",
    texto: "Conheci a Larissa como professora, em cursos e disciplinas de pós-graduação, acompanhei seu trabalho por um tempo antes de iniciar a supervisão com ela.\n\nTenho encontrado nesse espaço um lugar de elaboração e construção do pensamento clínico. Muitas vezes, chego à supervisão angustiada e saio com o olhar mais esclarecido sobre as dificuldades que atravessam cada caso e os caminhos possíveis para a condução. Admiro muito a maneira humana e cuidadosa com que a Larissa conduz as supervisões, além de sua escuta e olhar clínico, sempre tão aguçados.\n\nNa supervisão em grupo, a troca e a possibilidade de acompanhar os casos dos pares também ampliam nossa escuta e contribuem neste processo de construção e tecer da clínica.",
  },
  {
    nome: "Amanda Carolina Moralez",
    descricao: "Psicóloga",
    foto: "/supervisao/amanda-carolina-moralez.jpg",
    texto: "Participar da supervisão clínica em grupo com a psicóloga Larissa tem sido uma experiência muito enriquecedora para minha prática profissional. Além da escuta cuidadosa e das contribuições da Larissa na discussão e condução dos casos, considero especialmente valiosa a possibilidade de compartilhar experiências, perspectivas e reflexões com outros psicólogos.\n\nAs trocas que acontecem no grupo ampliam nosso olhar sobre os casos, possibilitam novas leituras e nos ajudam a construir caminhos para a condução clínica. Acredito que a supervisão é um espaço fundamental para o desenvolvimento contínuo do psicólogo, tanto pelo aprofundamento teórico e clínico quanto pela oportunidade de sustentar nossas dúvidas e inquietações diante da complexidade da prática.\n\nTem sido um espaço de muito aprendizado, reflexão e crescimento profissional.",
  },
  {
    nome: "Fernanda Tavares",
    descricao: "Psicóloga",
    foto: "/supervisao/fernanda-tavares.jpg",
    texto: "Falar da minha supervisão e da minha supervisora me emociona.\n\nPassei por algumas experiências com supervisão e me sentia frustrada, pois não me sentia vista em meus valores, compreendida em minhas escolhas e acolhida com cuidado.\n\nA Lari, pelo contrário, sempre respeitou minhas decisões, sempre pontuou seu ponto de vista com respeito e, o mais importante, sempre, sempre, sempre trabalhou com muito carinho.\n\nQuando iniciei, me surpreendi com o quanto ela nunca se importou com o tempo cronológico de supervisão. O que sempre importou para ela, em primeiro lugar, é ter a certeza de que compreendemos o que ela queria passar.\n\nMe sinto extremamente acolhida e respeitada.\n\nSou muito grata à Lari e ao quanto a supervisão dela me faz crescer como psi.\n\nMinha clínica é desafiadora. Atendo, em sua grande maioria, pessoas com transtornos psiquiátricos que os levam a angústias impensáveis. A Lari me ajuda a ter colo para acolher, escuta sensível para escutar e pulso para frear o que se faz necessário.\n\nObrigada de todo meu coração, Lari.\n\nAlém de uma supervisora incrível, você é um ser humano fantástico.\n\nTenho crescido e aprendido muito com você.",
  },
];

// Stories de supervisionandos (destaque "Supervisão" do Instagram), recortados
// e creditados pelo @ de quem postou. O alt transcreve o texto de cada story.
const STORIES: { arquivo: string; w: number; h: number; autor: string; alt: string }[] = [
  { arquivo: "borderline-psi", w: 720, h: 1280, autor: "borderline_psi", alt: "É sobre estudar com afeto. Algumas supervisões continuam reverberando mesmo depois da chamada acabar… Supervisão que marcou minha vida pra sempre. Muito obrigada @larissaponcepsi" },
  { arquivo: "psic-adrianaoliveira-2", w: 720, h: 1282, autor: "psic.adrianaoliveira", alt: "Thank you! Dia de supervisão porque o cuidado com o paciente vai além do estudo… @larissaponcepsi. Sempre com colocações importantes para o seguimento e cuidado do caso" },
  { arquivo: "oipsicarol-2", w: 720, h: 1285, autor: "oipsicarol", alt: "Sou muito grata por esse grupo e por ter não só uma supervisora, mas uma facilitadora acolhedora, empática e humana. Tantas trocas valiosas e um lugar seguro de construção. Muito obrigada @larissaponcepsi" },
  { arquivo: "psikesiasimeao-jornada", w: 720, h: 1370, autor: "psikesiasimeao", alt: "Resposta de @larissaponcepsi: Que alegria acompanhar você nesta jornada! Story de psikesiasimeao: hoje é dia do psicólogo e me peguei pensando no quanto é revolucionário estar em coletivo…" },
  { arquivo: "psicologa-marianaalves-2", w: 720, h: 1062, autor: "psicologa.marianaalves", alt: "Supervisão clínica dos atendimentos. Como é bom ter com quem dividir, aprender, sustentar e suportar todos nossos anseios dos processos. @larissaponcepsi" },
  { arquivo: "veronicasuedlisboa-psic", w: 720, h: 1285, autor: "veronicasuedlisboa_psic", alt: "Thank you. Último dia de supervisão do ano. @larissaponcepsi obrigada por toda paciência e dedicação que sempre oferece nesse processo de supervisão. A cada encontro, podemos vivenciar o que significa ser um “facilitador” no processo do outro. Grata por todos aprendizados. E obrigada meninas pelo vínculo (atrás da telinha) e por todas as trocas!" },
  { arquivo: "isaalves-psi", w: 720, h: 1275, autor: "isaalves.psi", alt: "Bom dia com supervisão clínica, ampliando meu olhar & repertório, sendo um dos cuidados com quem acompanho" },
  { arquivo: "eppmpr", w: 720, h: 1285, autor: "eppmpr", alt: "Dia de supervisão clínica. Turma do 2º ano da Pós-graduação. Com a @larissaponcepsi" },
  { arquivo: "kleiadutra", w: 720, h: 1240, autor: "kleiadutra", alt: "Histórias tomando forma e compreensão! @eppmpr" },
  { arquivo: "psi-mayararibeiro", w: 720, h: 1285, autor: "psi.mayararibeiro", alt: "Que experiência. Dia de supervisão clínica. Turma do 2º ano da Pós-graduação. Com a @larissaponcepsi" },
  { arquivo: "thatila-psi-2", w: 720, h: 1275, autor: "thatila.psi", alt: "3 de fev. de 2026. Mais uma supervisão suficientemente boa pra conta. @larissaponcepsi" },
  { arquivo: "psikesiasimeao", w: 720, h: 1275, autor: "psikesiasimeao", alt: "Dia de supervisão de caso com a melhor @larissaponcepsi" },
  { arquivo: "veronicavsued-psic-2", w: 720, h: 1275, autor: "veronicavsued_psic", alt: "Nosso espaço para cuidar da clínica, sustentar as nossas dúvidas e continuar pensando. @larissaponcepsi" },
  { arquivo: "emillyizapsi-2", w: 720, h: 1272, autor: "emillyizapsi", alt: "Bom dia, sexta-feira, com supervisão em grupo por aqui. @larissaponcepsi" },
  { arquivo: "psilarabalera-2", w: 720, h: 1271, autor: "psilarabalera", alt: "Hoje teve grupo de supervisão com a @larissaponcepsi" },
  { arquivo: "aryanepenteado-psi", w: 720, h: 1275, autor: "aryanepenteado.psi", alt: "Cansadas, mas estudiosas! @larissaponcepsi arrasando em mais um curso incrível" },
  { arquivo: "psikesiasimeao-2", w: 720, h: 1275, autor: "psikesiasimeao", alt: "Seguimos aqui aprendendo e refinando a escuta clínica com a @larissaponcepsi" },
  { arquivo: "veronicavsued-psic-3", w: 720, h: 1282, autor: "veronicavsued_psic", alt: "Supervisão nossa de cada dia, porque a clínica também se faz pensando, repensando e às vezes pensando mais uma vez!" },
  { arquivo: "psi-amandamoralez", w: 720, h: 1280, autor: "psi.amandamoralez", alt: "Supervisão de casos com @larissaponcepsi. A supervisão é um dos pilares fundamentais na atuação do psicólogo, é nesse espaço que podemos aprofundar em casos que precisam de maior atenção para um direcionamento clínico de qualidade e ético." },
  { arquivo: "oipsicarol", w: 720, h: 890, autor: "oipsicarol", alt: "Manhã de quinta com Supervisão em Grupo. Nada como um espaço suficientemente bom de trocas, acolhimento, teoria e novas percepções de caso que a @larissaponcepsi nos proporciona." },
  { arquivo: "thatila-psi", w: 720, h: 1280, autor: "thatila.psi", alt: "Manhã de atendimentos on-line e supervisão clínica winnicottiana @larissaponcepsi. “Se o paciente não precisa de análise então faço alguma outra coisa” - Winnicott" },
  { arquivo: "veronicavsued-psic", w: 720, h: 1287, autor: "veronicavsued_psic", alt: "Mais um dia de supervisão winnicottiana por aqui… paciente fala, a gente escuta, interpreta… e no final descobre que quem precisava elaborar era a gente. Entre holding e umas boas dúvidas existenciais, seguimos sustentando, inclusive a nossa própria cabeça às vezes rs. Obrigada @larissaponcepsi por ser suficientemente boa" },
  { arquivo: "psic-adrianaoliveira", w: 720, h: 1280, autor: "psic.adrianaoliveira", alt: "Dia produtivo: Atendimentos (Brasil/Malta), Supervisão @larissaponcepsi, Reunião, Estudo. Porque cuidar de cada paciente exige uma técnica e uma presença diferente" },
  { arquivo: "camilamolina-psi", w: 720, h: 1277, autor: "camilamolina.psi", alt: "Hoje foi dia de supervisão clínica em grupo! @larissaponcepsi" },
  { arquivo: "barbaraangeli-psi", w: 720, h: 1277, autor: "barbaraangeli.psi", alt: "O dia hoje começou com supervisão de caso. As trocas são tão ricas e essenciais para o nosso trabalho. Obrigada pela parceria @larissaponcepsi" },
  { arquivo: "psilarabalera", w: 720, h: 1000, autor: "psilarabalera", alt: "E de manhã teve grupo de supervisão com a diva @larissaponcepsi" },
  { arquivo: "psicologa-marianaalves", w: 720, h: 1272, autor: "psicologa.marianaalves", alt: "Supervisão clínica dos atendimentos @larissaponcepsi. Tempo precioso de transformações" },
  { arquivo: "emillyizapsi", w: 720, h: 1277, autor: "emillyizapsi", alt: "Manhã de supervisão com a @larissaponcepsi, sempre incrível, mas a de hoje…" },
  { arquivo: "psicovaneila", w: 720, h: 1280, autor: "psicovaneila", alt: "Por aqui seguimos: 17:00 grupo @larissaponcepsi, 18:30 paciente online, 19:30 paciente online" },
];

export default function SupervisaoPage() {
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
          <nav aria-label="Seções da página" className="flex items-center gap-4">
            <a href="#como-funciona" className="hidden md:inline text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
              Como funciona
            </a>
            <a href="#depoimentos" className="hidden md:inline text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
              Depoimentos
            </a>
            <a href="#faq" className="hidden md:inline text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
              Perguntas
            </a>
            <a href="/curso-psicanalise-winnicottiana/" className="hidden md:inline text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
              Curso
            </a>
            <a href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8b4a7a] hover:text-[#d228a7]">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar ao site</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="section-padding bg-[#c5e6e8]" aria-labelledby="sup-h1">
          <div className="max-w-[1120px] mx-auto grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12 items-center">
            <div>
              <h1 id="sup-h1" className="curso-titulo mb-4">
                Supervisão winnicottiana
                <span className="block curso-subtitulo">Supervisão clínica individual e em grupo, online, para psicólogos e psicanalistas</span>
              </h1>
              <p className="body-text text-base md:text-lg mb-4">
                A supervisão clínica conduzida pela <mark className="grifo">Dra. Larissa Garcia Ponce</mark>, doutora e mestre em Psicologia
                Clínica pela PUC-SP, é orientada pela <mark className="grifo">psicanálise</mark>, com foco na{" "}
                <mark className="grifo">psicanálise winnicottiana</mark>, e pelo <mark className="grifo">pensamento psicodinâmico</mark>. Dirige-se a
                psicólogos e psicanalistas que buscam aprofundar sua prática na compreensão dos casos, no manejo de
                situações complexas e no desenvolvimento de uma escuta sensível e autêntica.
              </p>
              <p className="body-text mb-7">
                Modalidades de supervisão: <mark className="grifo">individual e em grupo</mark>, online, pelo Zoom.
              </p>
              <a
                href={LINKS.whatsappSupervisao}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base font-medium"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>INFORMAÇÕES E AGENDAMENTO</span>
              </a>
            </div>
            <img
              src={fotoSupervisao}
              alt="Larissa Garcia Ponce sorrindo e escrevendo em um caderno, à mesa com livros de D. W. Winnicott"
              width={900}
              height={1200}
              className="w-full max-w-[360px] mx-auto rounded-[16px] border-4 border-[#ffffff] shadow-md object-cover"
            />
          </div>
        </section>

        <section id="como-funciona" className="section-padding bg-[#ffffff]" aria-labelledby="como-funciona-h">
          <div className="max-w-[880px] mx-auto">
            <h2 id="como-funciona-h" className="heading-h2 mb-4">Como funciona a supervisão em grupo</h2>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-left body-text border border-[#badbde] rounded-[12px]">
                <tbody>
                  {[
                    ["Participantes", "3 por grupo"],
                    ["Frequência", "Quinzenal: geralmente dois encontros por mês, excepcionalmente três"],
                    ["Duração", "1 hora por encontro"],
                    ["Formato", "Online, pelo Zoom"],
                    ["Dinâmica", "Em cada encontro, uma pessoa apresenta um caso para discussão"],
                    ["Grupos", "Mistos, com profissionais que atendem todas as faixas etárias"],
                    ["Valor", "O valor do encontro é dividido entre os três participantes (informações pelo WhatsApp)"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-[#badbde] last:border-b-0">
                      <th scope="row" className="p-3 font-semibold text-[#8b4a7a] align-top w-[34%]">{k}</th>
                      <td className="p-3">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="body-text mb-4">
              Esse formato é muito enriquecedor: mesmo quando não apresenta um caso, cada participante tem a
              oportunidade de aprender acompanhando as situações compartilhadas pelos colegas.
            </p>
            <h3 className="heading-h3 mb-2">Supervisão individual</h3>
            <p className="body-text">
              A supervisão individual também é online, pelo Zoom. Horários e valores são combinados pelo WhatsApp.
            </p>
          </div>
        </section>

        <section className="section-padding bg-[#f7e9e0]" aria-labelledby="proposta-h">
          <div className="max-w-[880px] mx-auto space-y-5 body-text">
            <h2 id="proposta-h" className="heading-h2 mb-2">A proposta da supervisão</h2>
            <blockquote className="p-6 border-l-4 border-[#8b4a7a] bg-[#e8b4ca]/70 rounded-r-[12px]">
              <p className="font-['Playfair_Display',Georgia,serif] text-[#8b4a7a] italic text-base md:text-lg leading-relaxed">
                A supervisão clínica é um espaço fundamental para o amadurecimento de um psicoterapeuta comprometido
                com a qualidade de seu trabalho.
              </p>
            </blockquote>
            <p>
              Pautada na ética do cuidado, tão valiosa para Winnicott, a travessia acompanhada entre profissionais se
              constitui como um espaço seguro de escuta que, ao respeitar e valorizar a singularidade do encontro
              terapeuta-paciente, fomenta a reflexão e a elaboração da experiência clínica — terreno fértil onde o
              percurso profissional encontra sustentação para amadurecer.
            </p>
            <p>
              Frequentemente, nos deparamos com pacientes — e, muitas vezes, com suas famílias, em um último recurso
              após tratamentos fracassados — que padecem de sofrimentos profundos e demandantes. Manejar clinicamente
              essas agonias é uma tarefa que desafia até mesmo os psicoterapeutas mais experientes, exigindo um cuidado
              que transcende os limites rígidos do setting tradicional, dos cinquenta minutos e de um enquadre distante.
            </p>
            <p>
              No trabalho com esse público, o grande desafio dos profissionais reside nas dificuldades de comunicação,
              que nem sempre indicam resistência ao tratamento. Para alcançar aqueles que não conseguem expressar sua
              dor verbalmente — adultos com aspectos emocionais não amadurecidos, pacientes-limite que testam nossos
              limites com ataques pessoais —, precisamos ampliar nosso repertório e desenvolver, de modo criativo, nosso
              próprio jeito (embasado) de manejar cada caso.
            </p>
            <p>
              Nesse ambiente facilitador, adaptado ao ritmo pessoal de cada supervisionando, as angústias e dúvidas podem
              ser sustentadas, os fenômenos clínicos compreendidos e as estratégias de manejo adequado a cada caso podem
              ser criados e encontrados em um espaço transicional seguro, potente e criativo que pavimenta o
              amadurecimento pessoal de cada profissional e contribui para a construção de uma prática clínica autônoma,
              autêntica e significativa.
            </p>
          </div>
        </section>

        <section className="section-padding bg-[#ffffff]" aria-labelledby="supervisora-h">
          <div className="max-w-[880px] mx-auto body-text space-y-4">
            <h2 id="supervisora-h" className="heading-h2 mb-2">Quem conduz: Profa. Dra. Larissa Garcia Ponce</h2>
            <p>
              Larissa Garcia Ponce é psicóloga formada pela UNESP (CRP 08/24725), <mark className="grifo">doutora e mestre em Psicologia
              Clínica pela PUC-SP</mark> e psicanalista winnicottiana filiada ao IBPW e à IWA. Há <mark className="grifo">mais de dez anos</mark>{" "}
              realiza supervisão clínica individual e em grupo, tendo acompanhado <mark className="grifo">mais de 120 profissionais</mark> no
              atendimento de crianças, adolescentes, adultos e quadros graves. Na supervisão, dedica atenção ao
              desenvolvimento profissional dos supervisionandos e à angústia própria do psicoterapeuta iniciante.
            </p>
            <p>
              É professora da Pós-Graduação em Psicanálise Winnicottiana da PUC-PR e da especialização em Psicoterapia
              Psicanalítica Contemporânea da EPPM, e idealizadora da{" "}
              <a href="/curso-psicanalise-winnicottiana/" className="text-[#b01e8c] font-semibold underline">
                Imersão Winnicottiana, curso de Winnicott online
              </a>
              .
            </p>
          </div>
        </section>

        <section id="depoimentos" className="section-padding bg-[#c5e6e8]" aria-labelledby="depoimentos-h">
          <div className="max-w-[1120px] mx-auto">
            <h2 id="depoimentos-h" className="heading-h2 text-center mb-8">Depoimentos de supervisionandos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DEPOIMENTOS.map((d) => (
                <figure key={d.nome} className="bg-[#ffffff] rounded-[12px] border border-[#badbde] p-6 shadow-xs">
                  <blockquote className="body-text italic whitespace-pre-line">“{d.texto}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3 font-semibold text-[#8b4a7a]">
                    <img
                      src={d.foto}
                      alt={`Foto de ${d.nome}`}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#e8b4ca] shrink-0"
                    />
                    <span>
                      {d.nome}
                      {d.descricao && (
                        <span className="block text-sm font-normal text-[#5a5a5a]">{d.descricao}</span>
                      )}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="nas-palavras" className="section-padding bg-[#f7e9e0]" aria-labelledby="nas-palavras-h">
          <div className="max-w-[1120px] mx-auto">
            <h2 id="nas-palavras-h" className="heading-h2 text-center mb-3">Nas palavras de quem participa</h2>
            <p className="body-text text-center mb-8">Stories publicados no Instagram por supervisionandos e alunos.</p>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
              {STORIES.map((st) => (
                <figure key={st.arquivo} className="mb-4 break-inside-avoid">
                  <img
                    src={`/supervisao/stories/${st.arquivo}.jpg`}
                    alt={`Story de @${st.autor}: ${st.alt}`}
                    width={st.w}
                    height={st.h}
                    loading="lazy"
                    className="w-full h-auto rounded-[12px] shadow-sm border border-[#badbde]"
                  />
                  <figcaption className="mt-1.5 text-sm font-semibold text-[#8b4a7a]">@{st.autor}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-padding bg-[#f7e9e0]" aria-labelledby="faq-h">
          <div className="max-w-[880px] mx-auto">
            <h2 id="faq-h" className="heading-h2 mb-4">Perguntas frequentes</h2>
            <div className="space-y-6">
              {FAQ.map((f) => (
                <div key={f.q}>
                  <h3 className="heading-h3 mb-2">{f.q}</h3>
                  <p className="body-text">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="pt-8 text-center">
              <a
                href={LINKS.whatsappSupervisao}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base font-medium"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>INFORMAÇÕES E AGENDAMENTO</span>
              </a>
            </div>
          </div>
        </section>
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
