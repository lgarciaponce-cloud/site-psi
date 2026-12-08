import React from "react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { LINKS } from "../data";
// Mesma foto da seção de supervisão da home (data.ts: photoSupervisao).
const coracaoImg = "/larissa_coracao.jpg";

// Página de supervisão winnicottiana, pensada para busca (Google) e IAs.
// O FAQ é repetido como JSON-LD em supervisao-winnicottiana/index.html:
// ao mudar uma pergunta aqui, mude lá também.

export const FAQ: { q: string; a: string }[] = [
  {
    q: "O que é a supervisão winnicottiana?",
    a: "É a supervisão clínica orientada pela psicanálise de D. W. Winnicott e pela Teoria do Amadurecimento Emocional. Os casos são compreendidos a partir do amadurecimento do paciente e das condições ambientais de que ele dependeu, o que orienta o diagnóstico e o manejo clínico.",
  },
  {
    q: "A supervisão é individual ou em grupo?",
    a: "Larissa Garcia Ponce oferece as duas modalidades, individual e em grupo, ambas online.",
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
    a: "Larissa Garcia Ponce, psicóloga (CRP 08/24725), mestre e doutora em Psicologia Clínica pela PUC-SP e psicanalista winnicottiana filiada ao IBPW e à IWA. Há mais de dez anos realiza supervisão clínica individual e em grupo e já acompanhou mais de 120 profissionais.",
  },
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
                <span className="block curso-subtitulo">Supervisão clínica em Winnicott, individual e em grupo, online</span>
              </h1>
              <p className="body-text text-base md:text-lg mb-4">
                A supervisão clínica com a psicanalista Larissa Garcia Ponce, doutora e mestre em Psicologia Clínica
                pela PUC-SP, se dirige a psicólogos e psicanalistas que buscam aprofundar sua prática na{" "}
                <mark className="grifo">compreensão dos casos</mark>, no <mark className="grifo">manejo de situações complexas</mark> e no
                desenvolvimento de uma <mark className="grifo">escuta sensível e autêntica</mark>, a partir da psicanálise de D. W. Winnicott.
              </p>
              <p className="body-text mb-7">
                Atendimento <mark className="grifo">individual e em grupo</mark>, sempre <mark className="grifo">online, pelo Zoom</mark>.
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
              src={coracaoImg}
              alt="Larissa Ponce acolhedora com almofada de coração em orientação e supervisão clínica"
              width={500}
              height={750}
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
              Larissa Garcia Ponce é psicóloga formada pela UNESP (CRP 08/24725), <mark className="grifo">mestre e doutora em Psicologia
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
