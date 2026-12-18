import React, { useState } from 'react';

const PERGUNTAS_FREQUENTES = [
  {
    pergunta: "Como recebo as 60 Fichas?",
    resposta:
      "Logo após a confirmação do pagamento, você recebe o acesso no seu e-mail. É só baixar o PDF e começar a consultar.",
  },
  {
    pergunta: "Preciso entender de imposto para aproveitar o material?",
    resposta:
      "Não. As fichas foram feitas para dono de oficina, não para contador: linguagem direta, comparativos visuais e exemplos com peça, mão de obra, frota e seguradora.",
  },
  {
    pergunta: "O material substitui o meu contador?",
    resposta:
      "Não, e nem é a proposta. As fichas te preparam para decidir e para chegar na reunião com o contador sabendo o que perguntar. A decisão final do regime é sempre validada com ele.",
  },
  {
    pergunta: "Serve para oficina que só atende pessoa física?",
    resposta:
      "Serve. Quem atende balcão sente a reforma na margem e no caixa: precificação de peça x mão de obra, compras com e sem crédito e a nova nota fiscal estão explicados ficha a ficha.",
  },
  {
    pergunta: "Serve para quem atende frota e seguradora?",
    resposta:
      "Serve, e é onde a reforma mais aperta: o módulo do Vazamento 1 explica o crédito da nota e por que sua oficina pode ficar mais cara para a frota sem aumentar o preço.",
  },
  {
    pergunta: "O que muda entre o Plano Básico e o Completo?",
    resposta:
      "O Básico traz as 60 fichas. O Completo traz as 60 fichas mais os 6 bônus: calculadora de precificação, simulador Simples puro x híbrido, kit de mensagens, pack imprimível, atualizações de 2027 e planilha de caixa.",
  },
  {
    pergunta: "As planilhas dos bônus já vêm com os impostos preenchidos?",
    resposta:
      "Não, de propósito: alíquota e percentual são campos que você ou o seu contador informam, porque variam por oficina e por regime. As fórmulas já vêm prontas e com exemplo ilustrativo etiquetado.",
  },
  {
    pergunta: "Consigo ler no celular dentro da oficina?",
    resposta:
      "Sim. O PDF abre no celular, tablet e computador, e o Pack Imprimível do Plano Completo foi feito para imprimir e colar na parede.",
  },
  {
    pergunta: "O material promete economia de imposto?",
    resposta:
      "Não promete economia nem crédito garantido. Ele mostra onde o dinheiro pode vazar, como comparar os caminhos e o que decidir com o seu contador, com exemplos ilustrativos etiquetados.",
  },
  {
    pergunta: "E se a regra mudar em 2027?",
    resposta:
      "No Plano Completo, o bônus de Atualizações cobre as janelas de março e setembro de 2027: você recebe a revisão do material com o que tiver mudado.",
  },
  {
    pergunta: "Quanto tempo leva para receber o material?",
    resposta:
      "O acesso é liberado logo após a confirmação do pagamento, direto no seu e-mail.",
  },
  {
    pergunta: "Posso imprimir o PDF?",
    resposta:
      "Pode. As fichas foram desenhadas para leitura na tela e também imprimem bem em A4, para deixar na bancada ou no escritório da oficina.",
  },
  {
    pergunta: "O material possui garantia?",
    resposta:
      "Sim, garantia incondicional de 7 dias. Se não ajudar você a se preparar para 2027, basta pedir o reembolso dentro do prazo e devolvemos o valor pago, sem burocracia.",
  },
];

export default function FaqAccordion() {
  const [faqAberta, setFaqAberta] = useState<number | null>(null);

  const alternarFaq = (indice: number) => {
    setFaqAberta((atual) => (atual === indice ? null : indice));
  };

  return (
    <div className="mt-8 w-full space-y-3">
      {PERGUNTAS_FREQUENTES.map((item, idx) => {
        const aberta = faqAberta === idx;
        return (
          <div key={idx} className="overflow-hidden rounded-2xl bg-white text-[#0B2745] shadow-md">
            <button
              type="button"
              aria-expanded={aberta}
              onClick={() => alternarFaq(idx)}
              className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#12395B]"
            >
              <span className="text-sm font-bold text-[#0B2745] sm:text-base">{item.pergunta}</span>
              <span
                className={`shrink-0 text-xl font-bold leading-none text-[#0B2745] transition-transform duration-200 ${
                  aberta ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            {aberta && (
              <div className="border-t border-[#0B2745]/10 px-5 py-4 text-sm leading-relaxed text-[#0B2745]/95 sm:text-base">
                {item.resposta}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
