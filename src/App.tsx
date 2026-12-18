import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';

const FaqAccordion = lazy(() => import('./components/FaqAccordion'));

// ===== CONFIGURAÇÃO — TROQUE OS LINKS AQUI =====
const CHECKOUT_BASICO   = "https://app.zuptos.com.br/checkout/2d8f55f1ea9b04d2";
const CHECKOUT_POPUP    = "https://app.zuptos.com.br/checkout/526ca58901f08321";
const CHECKOUT_COMPLETO = "https://app.zuptos.com.br/checkout/83b57f1974ed5f31";

const IMAGENS = {
  hero: "/images/mockup-680w.webp",
  heroSrcSet: "/images/mockup-680w.webp 680w, /images/mockup-1020w.webp 1020w",
  ficha1: "/images/ficha-1-480w.webp",
  ficha1SrcSet: "/images/ficha-1-480w.webp 480w, /images/ficha-1-720w.webp 720w",
  ficha2: "/images/ficha-2-480w.webp",
  ficha2SrcSet: "/images/ficha-2-480w.webp 480w, /images/ficha-2-720w.webp 720w",
  ficha3: "/images/ficha-3-480w.webp",
  ficha3SrcSet: "/images/ficha-3-480w.webp 480w, /images/ficha-3-720w.webp 720w",
  ficha4: "/images/ficha-4-480w.webp",
  ficha4SrcSet: "/images/ficha-4-480w.webp 480w, /images/ficha-4-720w.webp 720w",
  ficha5: "/images/ficha-5-480w.webp",
  ficha5SrcSet: "/images/ficha-5-480w.webp 480w, /images/ficha-5-720w.webp 720w",
  ficha6: "/images/ficha-6-480w.webp",
  ficha6SrcSet: "/images/ficha-6-480w.webp 480w, /images/ficha-6-720w.webp 720w",
  donoOficina: "/images/dono-oficina.webp",
  avatares: "/images/avatares.webp",
  tudoReceber: "/images/mockup-680w.webp",
  bonus1: "/images/bonus-1.webp",
  bonus2: "/images/bonus-2.webp",
  bonus3: "/images/bonus-3.webp",
  bonus4: "/images/bonus-4.webp",
  bonus5: "/images/bonus-5.webp",
  bonus6: "/images/bonus-6.webp",
  planoBasico: "/images/plano-basico.webp",
  planoCompleto: "/images/mockup-680w.webp",
  bannerCompleto: "/images/banner-completo.webp",
  seloGarantia: "/images/selo-garantia.webp",
  passo1: "/images/passo-1.webp",
  passo2: "/images/passo-2.webp",
  passo3: "/images/passo-3.webp",
};

// ===== IMAGENS DOS DEPOIMENTOS (OTIMIZADAS LOCALMENTE) =====
const FOTOS_DEPOIMENTOS = {
  carlos: "/images/depoimento-carlos.webp",
  rafael: "/images/depoimento-rafael.webp",
  jorge: "/images/depoimento-jorge.webp",
};

// Espaço reservado para o dono inserir pixels/eventos de rastreamento no futuro, se desejar.
// Nenhum evento de tracking é disparado ao clicar nos botões atualmente.

function montarUrlCheckout(urlBase: string): string {
  if (typeof window === "undefined") {
    return urlBase;
  }
  const queryAtual = window.location.search;
  if (!queryAtual) {
    return urlBase;
  }
  try {
    const urlDestino = new URL(urlBase);
    const paramsPagina = new URLSearchParams(queryAtual);
    paramsPagina.forEach((valor, chave) => {
      if (!urlDestino.searchParams.has(chave)) {
        urlDestino.searchParams.set(chave, valor);
      }
    });
    return urlDestino.toString();
  } catch {
    return urlBase;
  }
}

interface ImagemSeguraProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
  eager?: boolean;
  fetchPriority?: "high" | "low" | "auto";
}

function ImagemSegura({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  className = "",
  eager = false,
  fetchPriority = "low",
}: ImagemSeguraProps) {
  const [falhou, setFalhou] = useState(false);

  if (falhou) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded-xl bg-[#0B2745]/20 p-4 text-center text-xs font-medium text-current/80 ${className}`}
      >
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFalhou(true)}
      className={className}
    />
  );
}

const FICHAS_CARROSSEL = [
  {
    src: IMAGENS.ficha1,
    srcSet: IMAGENS.ficha1SrcSet,
    width: 480,
    height: 678,
    aspectClass: "aspect-[480/678]",
    alt: "Ficha visual 1 explicando a Nova Reforma Tributária para oficinas mecânicas",
  },
  {
    src: IMAGENS.ficha2,
    srcSet: IMAGENS.ficha2SrcSet,
    width: 480,
    height: 678,
    aspectClass: "aspect-[480/678]",
    alt: "Ficha visual 2 mostrando comparativo de crédito na nota fiscal para frotas",
  },
  {
    src: IMAGENS.ficha3,
    srcSet: IMAGENS.ficha3SrcSet,
    width: 480,
    height: 699,
    aspectClass: "aspect-[480/699]",
    alt: "Ficha visual 3 sobre precificação de peça e mão de obra na ordem de serviço",
  },
  {
    src: IMAGENS.ficha4,
    srcSet: IMAGENS.ficha4SrcSet,
    width: 480,
    height: 699,
    aspectClass: "aspect-[480/699]",
    alt: "Ficha visual 4 detalhando caixa e vencimento do imposto antes do recebimento",
  },
  {
    src: IMAGENS.ficha5,
    srcSet: IMAGENS.ficha5SrcSet,
    width: 480,
    height: 699,
    aspectClass: "aspect-[480/699]",
    alt: "Ficha visual 5 comparando Simples Nacional puro e regime híbrido",
  },
  {
    src: IMAGENS.ficha6,
    srcSet: IMAGENS.ficha6SrcSet,
    width: 480,
    height: 699,
    aspectClass: "aspect-[480/699]",
    alt: "Ficha visual 6 com caixa de decisão e cartão Não Faça para a virada de 2027",
  },
];

const BLOCOS_O_QUE_ENCONTRA = [
  {
    titulo: "Assuntos organizados para você se localizar",
    texto:
      "Abra o índice, encontre o módulo e vá direto ao tema que está pegando na sua oficina: cliente, margem, caixa, decisão ou virada. Cada ficha resolve uma dúvida concreta, sem enrolação.",
  },
  {
    titulo: "Explicações que você acompanha visualmente",
    texto:
      "Entenda o que muda com textos curtos, setas, tabelas e comparativos lado a lado: como é hoje, como fica em 2027 e o que isso significa no preço da sua O.S.",
  },
  {
    titulo: "Exemplos na realidade da oficina",
    texto:
      "Acompanhe exemplos com peça, mão de obra, frota e seguradora, etiquetados e com as contas abertas, para você enxergar onde o dinheiro vaza antes de acontecer com você.",
  },
  {
    titulo: "Decisão pronta em cada ficha",
    texto:
      "Toda ficha termina com a caixa de decisão e o cartão 'NÃO FAÇA': o que fazer, o que evitar e o que perguntar para o seu contador antes de assinar qualquer coisa.",
  },
];

const PARA_QUEM_E = [
  "Entender a reforma sem juridiquês e encontrar a resposta da dúvida do dia sem se perder em lei e artigo.",
  "Não ficar mais caro para a frota e para a seguradora sem perceber, por causa do crédito da nota.",
  "Precificar peça e mão de obra do jeito certo na nova regra, sem comer a própria margem.",
  "Decidir entre Simples puro e híbrido com números na mão e saber o que perguntar ao contador.",
];

const LISTA_TUDO_QUE_RECEBE = [
  "60 fichas visuais em PDF, organizadas por módulo",
  "Módulo A — Fundamentos sem juridiquês (fichas 01–08)",
  "Módulo B — Vazamento 1: Cliente e o crédito da nota (09–20)",
  "Módulo C — Vazamento 2: Margem, peça x mão de obra (21–34)",
  "Módulo D — Vazamento 3: Caixa e a nova nota fiscal (35–46)",
  "Módulo E — A decisão: Simples puro ou híbrido (47–54)",
  "Módulo F — Virada e implementação (55–60)",
  "O que muda em 2027 e o que continua igual",
  "Por que sua oficina pode ficar mais cara para a frota sem aumentar o preço",
  "Crédito da nota: quem aproveita, quem não aproveita e por quê",
  "Peça e mão de obra na mesma O.S. sem errar a precificação",
  "Compras que geram crédito e compras que não geram",
  "Estoque na virada do ano: o que conferir antes de 31/12",
  "Imposto vencendo antes de a seguradora pagar: como se preparar",
  "A nova nota fiscal: campos de IBS e CBS sem rejeição",
  "Simples puro x híbrido: os dois caminhos comparados",
  "Janelas de decisão de março e setembro de 2027",
  "Checklist da virada: dezembro, janeiro e os primeiros meses",
  "Calendário de prazos de 2027 com as ressalvas de confirmação",
  'Cartão "NÃO FAÇA" e caixa de decisão em todas as fichas',
  "Exemplos ilustrativos etiquetados, com as contas abertas",
  "Acesso vitalício para consultar no seu ritmo",
];

const BONUS_COMPLETO = [
  {
    numero: 1,
    imagem: IMAGENS.bonus1,
    alt: "Capa do Bônus 1: Calculadora de Precificação da O.S. 2027",
    titulo: "Calculadora de Precificação da O.S. 2027",
    descricao:
      "Planilha pronta para montar o preço da O.S. separando peça e mão de obra, com margem, crédito e imposto informados por você ou pelo seu contador. Chega de precificar no chute.",
    valor: "R$ 19,90",
  },
  {
    numero: 2,
    imagem: IMAGENS.bonus2,
    alt: "Capa do Bônus 2: Simulador Simples Puro x Híbrido",
    titulo: "Simulador Simples Puro x Híbrido",
    descricao:
      "Compare os dois caminhos lado a lado com os números da sua oficina e chegue na reunião com o contador sabendo exatamente o que perguntar antes de decidir.",
    valor: "R$ 17,90",
  },
  {
    numero: 3,
    imagem: IMAGENS.bonus3,
    alt: "Capa do Bônus 3: Kit de Mensagens Prontas",
    titulo: "Kit de Mensagens Prontas",
    descricao:
      "Textos copiar e colar para frota, seguradora, locadora e cliente de balcão: aviso da nova nota, explicação do crédito e resposta para as objeções mais comuns.",
    valor: "R$ 12,90",
  },
  {
    numero: 4,
    imagem: IMAGENS.bonus4,
    alt: "Capa do Bônus 4: Pack Imprimível da Virada",
    titulo: "Pack Imprimível da Virada",
    descricao:
      "Checklists A4 para imprimir e colar na parede: virada de 31/12, janeiro de 2027, calendário de prazos e conferência semanal do caixa.",
    valor: "R$ 14,90",
  },
  {
    numero: 5,
    imagem: IMAGENS.bonus5,
    alt: "Capa do Bônus 5: Atualizações 2027 — Março e Setembro",
    titulo: "Atualizações 2027 — Março e Setembro",
    descricao:
      "Nas duas janelas de decisão de 2027 você recebe a revisão do material com o que tiver mudado, para decidir de novo com informação atualizada. As atualizações de março e setembro de 2027 são exclusivas para quem comprar o Plano Completo e não fazem parte do Plano Básico.",
    valor: "R$ 18,90",
  },
  {
    numero: 6,
    imagem: IMAGENS.bonus6,
    alt: "Capa do Bônus 6: Planilha de Caixa e Provisão do Imposto",
    titulo: "Planilha de Caixa e Provisão do Imposto",
    descricao:
      "Controle o fluxo de 2027 e provisione o imposto de cada O.S. antes de ele vencer, mesmo quando a seguradora demora para pagar.",
    valor: "R$ 15,90",
  },
];

const DEPOIMENTOS = [
  {
    foto: FOTOS_DEPOIMENTOS.carlos,
    alt: "Retrato de Carlos Eduardo Ramos, dono de oficina em Campinas/SP",
    texto:
      "Rapaz, eu achava que essa reforma era conversa pra contador. Abri as fichas e em meia hora entendi o que muda na minha oficina em 2027. Direto ao ponto, sem juridiquês, e já cheguei no meu contador sabendo o que perguntar.",
    autor: "Carlos Eduardo Ramos — Campinas/SP",
  },
  {
    foto: FOTOS_DEPOIMENTOS.rafael,
    alt: "Retrato de Rafael Teixeira, dono de auto center em Goiânia/GO",
    texto:
      "Atendo frota aqui na região e não tinha noção nenhuma desse negócio de crédito da nota. O material abriu meu olho antes de eu perder cliente pro concorrente sem nem saber o porquê. Valeu cada centavo.",
    autor: "Rafael Teixeira — Goiânia/GO",
  },
  {
    foto: FOTOS_DEPOIMENTOS.jorge,
    alt: "Retrato de Jorge Luiz Ferreira, dono de oficina em Curitiba/PR",
    texto:
      "O que me pegou foi a parte de peça e mão de obra separados na O.S. Eu precificava tudo do mesmo jeito há anos. Agora monto o preço com a ficha do lado e sei onde estava vazando meu dinheiro.",
    autor: "Jorge Luiz Ferreira — Curitiba/PR",
  },
];

const LISTA_PLANO_BASICO = [
  "60 Fichas Visuais da Nova Reforma Tributária para Oficinas",
  "Acesso vitalício ao material",
  "Envio imediato após a confirmação do pagamento",
  "Garantia incondicional de 7 dias",
];

const LISTA_PLANO_COMPLETO = [
  {
    texto: "60 Fichas Visuais da Nova Reforma Tributária para Oficinas",
    destaque: false,
  },
  {
    texto: "6 módulos organizados: do fundamento à virada de 2027",
    destaque: false,
  },
  {
    texto: "Exemplos práticos de O.S. com peça e mão de obra separados",
    destaque: false,
  },
  {
    texto: "Checklists de decisão prontos pra usar com o contador",
    destaque: false,
  },
  {
    texto: "Consulte no celular, tablet ou computador, e imprima as fichas que quiser",
    destaque: false,
  },
  {
    texto: "Bônus 1 — Calculadora de Precificação da O.S. 2027",
    destaque: false,
  },
  {
    texto: "Bônus 2 — Simulador Simples Puro x Híbrido",
    destaque: false,
  },
  {
    texto: "Bônus 3 — Kit de Mensagens Prontas",
    destaque: false,
  },
  {
    texto: "Bônus 4 — Pack Imprimível da Virada",
    destaque: false,
  },
  {
    texto: "🔄 ATUALIZAÇÕES 2027 INCLUSAS — março e setembro (exclusivo do Completo)",
    destaque: true,
  },
  {
    texto: "Bônus 6 — Planilha de Caixa e Provisão do Imposto",
    destaque: false,
  },
  {
    texto: "Envio imediato por e-mail",
    destaque: false,
  },
  {
    texto: "Acesso vitalício ao material",
    destaque: false,
  },
  {
    texto: "Garantia de 7 dias incondicional",
    destaque: false,
  },
];

export default function App() {
  const [popupAberto, setPopupAberto] = useState(false);
  const urlCheckoutBasico = montarUrlCheckout(CHECKOUT_BASICO);
  const urlCheckoutPopup = montarUrlCheckout(CHECKOUT_POPUP);
  const urlCheckoutCompleto = montarUrlCheckout(CHECKOUT_COMPLETO);

  const carrosselPistaRef = useRef<HTMLDivElement | null>(null);
  const carrosselPrimeiroGrupoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let frameId = 0;
    let ultimoTempo = performance.now();
    let deslocamento = 0;
    const velocidadePxPorSegundo = 22;

    const animar = (agora: number) => {
      const dt = Math.min((agora - ultimoTempo) / 1000, 0.05);
      ultimoTempo = agora;

      const pista = carrosselPistaRef.current;
      const primeiroGrupo = carrosselPrimeiroGrupoRef.current;

      if (pista && primeiroGrupo) {
        const larguraGrupo = primeiroGrupo.offsetWidth;
        if (larguraGrupo > 0) {
          deslocamento += velocidadePxPorSegundo * dt;
          if (deslocamento >= larguraGrupo) {
            deslocamento -= larguraGrupo;
          }
          pista.style.transform = `translate3d(-${deslocamento}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(animar);
    };

    frameId = window.requestAnimationFrame(animar);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!popupAberto) return;

    const aoPressionarTecla = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPopupAberto(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", aoPressionarTecla);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", aoPressionarTecla);
    };
  }, [popupAberto]);

  const rolarParaPlanos = () => {
    const secaoPlanos = document.getElementById("planos");
    if (secaoPlanos) {
      secaoPlanos.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#12395B] text-white">
      {/* 1. Barra superior */}
      <header className="w-full bg-[#E5232D] px-4 py-2.5 text-center">
        <p className="font-display text-xs font-bold uppercase tracking-wider text-white sm:text-sm">
          ⚡ PREPARE SUA OFICINA PARA A REFORMA TRIBUTÁRIA DE 2027
        </p>
      </header>

      <main>
        {/* 2. Hero */}
        <section className="w-full bg-[#12395B] px-4 pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h1 className="font-display max-w-3xl text-balance text-2xl font-extrabold uppercase leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              60 FICHAS VISUAIS DA NOVA REFORMA TRIBUTÁRIA PARA OFICINAS
            </h1>

            <p className="font-display mt-4 max-w-3xl text-balance text-base font-extrabold uppercase leading-snug text-[#8FE000] sm:text-xl">
              ENTENDA O QUE MUDA NA SUA ORDEM DE SERVIÇO (O.S.), PRECIFIQUE SEM ERRAR E NÃO PERCA A FROTA EM 2027
            </p>

            <div className="mt-7 aspect-square w-full max-w-2xl">
              <ImagemSegura
                src={IMAGENS.hero}
                srcSet={IMAGENS.heroSrcSet}
                sizes="(max-width: 640px) 340px, 672px"
                width={680}
                height={680}
                alt="Apresentação do material 60 Fichas Visuais da Nova Reforma Tributária para Oficinas"
                eager
                fetchPriority="high"
                className="mx-auto aspect-square h-auto w-full rounded-2xl object-contain"
              />
            </div>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/95 sm:text-lg">
              A reforma tributária traduzida para a realidade da sua oficina em 60 fichas visuais
              densas e diretas: peça, mão de obra e crédito na mesma O.S. Você abre no celular,
              localiza a dúvida do dia e vê a explicação com comparativos, exemplos e a decisão
              pronta para aplicar — sem juridiquês e sem depender de achismo. Material atualizado para
              a virada de 2027.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center rounded-full bg-[#8FE000] px-4 py-1.5 text-xs font-bold text-[#0B2745] sm:text-sm">
                Acesso imediato
              </span>
              <span className="inline-flex items-center rounded-full bg-[#8FE000] px-4 py-1.5 text-xs font-bold text-[#0B2745] sm:text-sm">
                100% digital
              </span>
            </div>

            <p className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-xs text-white/95 sm:text-sm">
              <span>receba instantaneamente no seu</span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Mail className="h-4 w-4 text-[#8FE000]" aria-hidden="true" />
                e-mail
              </span>
            </p>

            <button
              type="button"
              onClick={rolarParaPlanos}
              className="font-display mt-6 inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#188536] px-7 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE000] sm:px-9 sm:text-base"
            >
              QUERO ACESSAR MINHAS 60 FICHAS →
            </button>

            <div className="mt-8 flex flex-col items-center">
              <ImagemSegura
                src={IMAGENS.avatares}
                width={240}
                height={80}
                alt="Donos de oficina mecânica e auto center"
                className="mx-auto aspect-[3/1] h-auto w-[120px] object-contain"
              />
              <p className="font-display mt-3 text-sm font-extrabold uppercase tracking-wide text-[#8FE000] sm:text-base">
                DONOS DE OFICINA, AUTO CENTER E CENTRO AUTOMOTIVO
              </p>
              <p className="mt-1 max-w-md text-xs text-white/95 sm:text-sm">
                que querem decidir o Simples, precificar certo e segurar a frota em 2027
              </p>
            </div>
          </div>
        </section>

        {/* 3. Veja por dentro */}
        <section className="w-full bg-[#0B2745] py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="font-display mx-auto max-w-3xl text-balance text-center text-xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              VEJA COMO AS FICHAS EXPLICAM A REFORMA COM COMPARATIVOS E EXEMPLOS NA SUA O.S.
            </h2>
          </div>

          <div
            className="mt-8 min-h-[380px] w-full overflow-hidden pb-2 sm:min-h-[440px] md:min-h-[470px]"
            aria-label="Carrossel contínuo de fichas visuais"
          >
            <div ref={carrosselPistaRef} className="flex w-max will-change-transform">
              {[0, 1].map((copia) => (
                <div
                  key={copia}
                  ref={copia === 0 ? carrosselPrimeiroGrupoRef : undefined}
                  aria-hidden={copia === 1}
                  className="flex shrink-0 items-start gap-4 pr-4 sm:gap-6 sm:pr-6"
                >
                  {FICHAS_CARROSSEL.map((ficha, index) => (
                    <div
                      key={`${copia}-${index}`}
                      className={`w-[260px] shrink-0 sm:w-[300px] md:w-[320px] ${ficha.aspectClass}`}
                    >
                      <ImagemSegura
                        src={ficha.src}
                        srcSet={ficha.srcSet}
                        sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, 320px"
                        width={ficha.width}
                        height={ficha.height}
                        alt={ficha.alt}
                        eager={copia === 0 && index === 0}
                        fetchPriority="low"
                        className="h-auto w-full rounded-2xl object-contain shadow-lg"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. O que você encontra */}
        <section className="w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              O QUE VOCÊ ENCONTRA NAS 60 FICHAS
            </h2>

            <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <div className="aspect-[680/907] overflow-hidden rounded-2xl shadow-xl">
                  <ImagemSegura
                    src={IMAGENS.donoOficina}
                    width={680}
                    height={907}
                    alt="Dono de oficina consultando as fichas visuais da reforma tributária"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                {BLOCOS_O_QUE_ENCONTRA.map((bloco, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <h3 className="font-display text-lg font-extrabold text-[#8FE000] sm:text-xl">
                      {bloco.titulo}
                    </h3>
                    <p className="text-base leading-relaxed text-white/95">{bloco.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Organize sua oficina */}
        <section className="w-full bg-[#F7F7F7] px-4 py-12 text-[#0B2745] sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 className="font-display text-2xl font-extrabold uppercase leading-tight text-[#0B2745] sm:text-3xl">
              ORGANIZE SUA OFICINA PARA 2027
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#0B2745] sm:text-lg">
              Tenha em um único material os 6 módulos da reforma para oficinas, com explicações
              visuais, exemplos e uma sequência organizada de decisão. Pare de perder tempo procurando
              resposta solta na internet enquanto o concorrente se prepara.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#0B2745] sm:text-lg">
              Com as fichas separadas por assunto, você abre o PDF, localiza a dúvida do momento e
              confere a explicação antes de precificar, emitir a nota ou responder a frota. Decida com
              o material aberto do lado, não no chute.
            </p>

            <button
              type="button"
              onClick={rolarParaPlanos}
              className="font-display mt-8 inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#188536] px-7 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2745] sm:px-9 sm:text-base"
            >
              QUERO GARANTIR MEU ACESSO →
            </button>
          </div>
        </section>

        {/* 6. Para quem é */}
        <section className="w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display mx-auto max-w-2xl text-balance text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              ESTE MATERIAL FOI DESENVOLVIDO PARA QUEM DESEJA
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
              {PARA_QUEM_E.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border-2 border-[#8FE000] bg-[#0B2745]/55 p-6 shadow-md"
                >
                  <span
                    className="mt-0.5 shrink-0 text-xl font-extrabold leading-none text-[#8FE000]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <p className="text-base leading-relaxed text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Tudo o que você vai receber */}
        <section className="w-full bg-[#0B2745] px-4 py-12 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <h2 className="font-display text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              TUDO O QUE VOCÊ VAI RECEBER
            </h2>

            <div className="mt-8 w-full rounded-2xl bg-white p-6 text-[#0B2745] shadow-2xl sm:p-10">
              <div className="flex flex-col items-center text-center">
                <span className="inline-flex items-center rounded-full bg-[#E5232D] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  ACESSO IMEDIATO
                </span>

                <h3 className="font-display mt-3 text-xl font-extrabold text-[#0B2745] sm:text-2xl">
                  Acesso imediato ao material completo
                </h3>

                <div className="mt-6 aspect-square w-full max-w-md">
                  <ImagemSegura
                    src={IMAGENS.tudoReceber}
                    srcSet={IMAGENS.heroSrcSet}
                    sizes="(max-width: 640px) 320px, 448px"
                    width={680}
                    height={680}
                    alt="Visão geral das 60 Fichas Visuais da Nova Reforma Tributária para Oficinas"
                    className="mx-auto aspect-square h-auto w-full rounded-xl object-contain"
                  />
                </div>

                <p className="mt-6 text-base font-bold text-[#0B2745] sm:text-lg">
                  60 Fichas Visuais da Nova Reforma Tributária para Oficinas
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 text-left text-sm text-[#0B2745] sm:text-base">
                {LISTA_TUDO_QUE_RECEBE.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-snug">
                    <span className="shrink-0" aria-hidden="true">
                      ✅
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-display mt-8 text-center text-base font-extrabold uppercase tracking-wide text-[#0B2745] sm:text-lg">
                ENTENDA, DECIDA E APLIQUE
              </p>
            </div>

            <button
              type="button"
              onClick={rolarParaPlanos}
              className="font-display mt-8 inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#188536] px-7 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE000] sm:px-9 sm:text-base"
            >
              QUERO RECEBER MINHAS 60 FICHAS →
            </button>

            <p className="mt-4 max-w-xl text-center text-xs text-white/95 sm:text-sm">
              Você recebe o acesso após a confirmação do pagamento diretamente no seu e-mail.
            </p>

            <p className="mt-3 max-w-xl text-center text-sm text-white sm:text-base">
              E não para por aí... no Plano Completo você também recebe{" "}
              <strong className="font-extrabold text-[#8FE000]">6 bônus especiais</strong>
            </p>
          </div>
        </section>

        {/* 8. Bônus */}
        <section className="w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display mx-auto max-w-2xl text-balance text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              BÔNUS DISPONÍVEIS SOMENTE NO PLANO COMPLETO
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {BONUS_COMPLETO.map((bonus) => (
                <article
                  key={bonus.numero}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white text-[#0B2745] shadow-xl"
                >
                  <div className="flex justify-center bg-[#F7F7F7] p-4">
                    <div className="aspect-square h-52 w-52">
                      <ImagemSegura
                        src={bonus.imagem}
                        width={420}
                        height={420}
                        alt={bonus.alt}
                        className="h-full w-full rounded-xl object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-[#E5232D] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                        BÔNUS #{bonus.numero}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-extrabold text-[#0B2745]">
                      {bonus.titulo}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#0B2745]/95 sm:text-base">
                      {bonus.descricao}
                    </p>

                    <p className="mt-4 text-sm font-semibold text-[#0B2745] tabular-nums sm:text-base">
                      Valor: <span className="line-through opacity-80">{bonus.valor}</span> ·{" "}
                      <strong className="font-extrabold text-[#15803D]">GRÁTIS</strong>
                    </p>

                    <p className="mt-2 text-xs text-[#0B2745]/80">
                      Bônus incluso apenas no plano completo
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Depoimentos */}
        <section className="cv-below-fold w-full bg-[#0B2745] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-display text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              QUEM JÁ ESTÁ SE PREPARANDO
            </h2>
            <p className="mt-2 text-center text-sm text-white/95 sm:text-base">
              Donos de oficina que abriram o material e já sabem onde a reforma aperta
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {DEPOIMENTOS.map((dep, idx) => (
                <article
                  key={idx}
                  className="flex flex-col items-center rounded-2xl bg-white p-6 text-center text-[#0B2745] shadow-xl"
                >
                  <div className="aspect-square h-20 w-20 overflow-hidden rounded-full border-2 border-[#12395B]/15">
                    <ImagemSegura
                      src={dep.foto}
                      width={160}
                      height={160}
                      alt={dep.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <p className="mt-4 text-lg tracking-widest text-[#B45309]" aria-label="5 estrelas">
                    ★★★★★
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#0B2745] sm:text-base">
                    "{dep.texto}"
                  </p>

                  <p className="mt-4 text-sm font-extrabold text-[#0B2745]">{dep.autor}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Planos */}
        <section id="planos" className="w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl">
            <p className="font-display text-center text-xs font-extrabold uppercase tracking-wider text-[#8FE000] sm:text-sm">
              PREPARE SUA OFICINA PARA 2027
            </p>

            <h2 className="font-display mx-auto mt-2 max-w-3xl text-balance text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              ESCOLHA COMO VOCÊ QUER SE PREPARAR PARA A REFORMA!
            </h2>

            <p className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-white/95 sm:text-sm">
              <span>receba instantaneamente no seu</span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Mail className="h-4 w-4 text-[#8FE000]" aria-hidden="true" />
                e-mail
              </span>
            </p>

            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
              {/* Plano Básico */}
              <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center text-[#0B2745] shadow-xl sm:p-8">
                <h3 className="font-display text-2xl font-extrabold text-[#0B2745]">Plano Básico</h3>

                <div className="mt-5 aspect-square w-full max-w-xs">
                  <ImagemSegura
                    src={IMAGENS.planoBasico}
                    width={640}
                    height={640}
                    alt="Capa do Plano Básico: 60 Fichas Visuais da Nova Reforma Tributária para Oficinas"
                    className="mx-auto aspect-square h-auto w-full rounded-xl object-contain"
                  />
                </div>

                <ul className="mt-6 w-full space-y-2.5 text-left text-sm text-[#0B2745] sm:text-base">
                  {LISTA_PLANO_BASICO.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-snug">
                      <span className="shrink-0" aria-hidden="true">
                        ✅
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 w-full text-left text-xs text-[#0B2745]/75">
                  Sem os 6 bônus e sem as atualizações de 2027.
                </p>

                <p className="mt-6 text-base font-semibold text-[#0B2745]/75 line-through tabular-nums">
                  R$ 29,90
                </p>
                <p className="font-display mt-1 text-4xl font-black text-[#15803D] tabular-nums sm:text-5xl">
                  R$ 17,90
                </p>
                <p className="mt-1 text-xs text-[#0B2745]/85 tabular-nums sm:text-sm">
                  ou 3x de R$ 6,47 no cartão
                </p>

                <button
                  type="button"
                  onClick={() => setPopupAberto(true)}
                  className="font-display mt-6 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-[#188536] px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2745] sm:text-base"
                >
                  QUERO O PLANO BÁSICO
                </button>
              </div>

              {/* Plano Completo */}
              <div className="flex flex-col overflow-hidden rounded-2xl border-4 border-[#8FE000] bg-white text-[#0B2745] shadow-2xl">
                <div className="aspect-[600/180] w-full">
                  <ImagemSegura
                    src={IMAGENS.bannerCompleto}
                    width={600}
                    height={180}
                    alt="Banner Plano Completo com todos os bônus"
                    className="h-auto w-full object-cover"
                  />
                </div>

                <div className="flex flex-col items-center p-6 text-center sm:p-8">
                  <span className="inline-flex items-center rounded-full bg-[#E5232D] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    ⭐ Melhor opção
                  </span>

                  <h3 className="font-display mt-3 text-2xl font-extrabold text-[#0B2745]">
                    Plano Completo
                  </h3>

                  <p className="mt-1 text-sm font-bold text-[#15803D] sm:text-base">
                    ✓ Todos os bônus inclusos
                  </p>

                  <div className="mt-5 aspect-square w-full max-w-xs">
                    <ImagemSegura
                      src={IMAGENS.planoCompleto}
                      srcSet={IMAGENS.heroSrcSet}
                      sizes="(max-width: 640px) 280px, 320px"
                      width={680}
                      height={680}
                      alt="Pacote Plano Completo: 60 Fichas Visuais mais 6 bônus especiais"
                      className="mx-auto aspect-square h-auto w-full rounded-xl object-contain"
                    />
                  </div>

                  <ul className="mt-6 w-full space-y-2.5 text-left text-sm text-[#0B2745] sm:text-base">
                    {LISTA_PLANO_COMPLETO.map((item, idx) =>
                      item.destaque ? (
                        <li
                          key={idx}
                          className="rounded-lg bg-[#8FE000] px-3 py-2 font-extrabold leading-snug text-[#0B2745]"
                        >
                          {item.texto}
                        </li>
                      ) : (
                        <li key={idx} className="flex items-start gap-2.5 leading-snug">
                          <span className="shrink-0" aria-hidden="true">
                            ✅
                          </span>
                          <span>{item.texto}</span>
                        </li>
                      )
                    )}
                  </ul>

                  <p className="mt-6 text-sm font-extrabold text-[#0B2745] sm:text-base">
                    Clique no botão abaixo e garanta já o seu! ↓
                  </p>

                  <p className="mt-4 text-base font-semibold text-[#0B2745]/75 line-through tabular-nums">
                    R$ 59,90
                  </p>
                  <p className="font-display mt-1 text-4xl font-black text-[#15803D] tabular-nums sm:text-5xl">
                    R$ 27,90
                  </p>
                  <p className="mt-1 text-xs text-[#0B2745]/85 tabular-nums sm:text-sm">
                    ou 3x de R$ 10,08 no cartão
                  </p>

                  <a
                    href={urlCheckoutCompleto}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#188536] px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2745] sm:text-base"
                  >
                    QUERO APROVEITAR
                  </a>

                  <p className="mt-3 text-xs text-[#0B2745]/80">7 dias de garantia incondicional</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. Garantia */}
        <section className="cv-below-fold w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <div className="aspect-[200/196] w-40 sm:w-44">
              <ImagemSegura
                src={IMAGENS.seloGarantia}
                width={200}
                height={196}
                alt="Selo de Garantia Incondicional de 7 Dias"
                className="mx-auto h-auto w-full object-contain"
              />
            </div>

            <h2 className="font-display mt-5 text-2xl font-extrabold uppercase text-white sm:text-3xl">
              GARANTIA DE 7 DIAS
            </h2>

            <p className="mt-2 text-base font-bold text-[#8FE000] sm:text-lg">
              Seu investimento é totalmente seguro
            </p>

            <p className="mt-4 text-base leading-relaxed text-white/95 sm:text-lg">
              Você terá <strong>7 dias para acessar e avaliar o material</strong>. Caso as fichas não
              ajudem você a entender o que muda na sua oficina, precificar com segurança e se preparar
              para 2027, basta solicitar o reembolso dentro do prazo da garantia e devolveremos o
              valor pago. <strong>Sem complicação e sem burocracia.</strong>
            </p>
          </div>
        </section>

        {/* 12. Como funciona o acesso */}
        <section className="cv-below-fold w-full bg-[#F7F7F7] px-4 py-12 text-[#0B2745] sm:py-16">
          <div className="mx-auto flex max-w-5xl flex-col items-center">
            <h2 className="font-display text-center text-2xl font-extrabold uppercase leading-tight text-[#0B2745] sm:text-3xl">
              COMO FUNCIONA O ACESSO:
            </h2>
            <p className="mt-1 text-center text-xs font-bold uppercase tracking-wider text-[#0B2745]/80 sm:text-sm">
              (PASSO A PASSO)
            </p>

            <div className="mt-8 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center rounded-2xl bg-[#E8F1FA] p-6 text-center shadow-sm">
                <div className="aspect-square h-16 w-16">
                  <ImagemSegura
                    src={IMAGENS.passo1}
                    width={128}
                    height={128}
                    alt="Ícone Passo 1: compra segura"
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display mt-4 text-lg font-extrabold text-[#0B2745]">Passo 1</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B2745] sm:text-base">
                  Você finaliza a compra de forma segura.
                </p>
              </div>

              <div className="flex flex-col items-center rounded-2xl bg-[#E8F1FA] p-6 text-center shadow-sm">
                <div className="aspect-square h-16 w-16">
                  <ImagemSegura
                    src={IMAGENS.passo2}
                    width={128}
                    height={128}
                    alt="Ícone Passo 2: recebimento imediato por e-mail"
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display mt-4 text-lg font-extrabold text-[#0B2745]">Passo 2</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B2745] sm:text-base">
                  Recebe o acesso na hora, direto no seu e-mail.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#0B2745]/85">
                  Liberado logo após a confirmação do pagamento. Celular · Tablet · Computador
                </p>
              </div>

              <div className="flex flex-col items-center rounded-2xl bg-[#E8F1FA] p-6 text-center shadow-sm">
                <div className="aspect-square h-16 w-16">
                  <ImagemSegura
                    src={IMAGENS.passo3}
                    width={128}
                    height={128}
                    alt="Ícone Passo 3: baixar e visualizar o PDF"
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="font-display mt-4 text-lg font-extrabold text-[#0B2745]">Passo 3</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0B2745] sm:text-base">
                  Baixe e visualize o material.
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#0B2745]/85">
                  Baixar o PDF · Consultar na oficina · Imprimir as páginas
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={rolarParaPlanos}
              className="font-display mt-8 inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#188536] px-8 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2745] sm:px-10 sm:text-base"
            >
              QUERO ACESSAR AGORA
            </button>
          </div>
        </section>

        {/* 13. Perguntas frequentes */}
        <section className="cv-below-fold w-full bg-[#12395B] px-4 py-12 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <h2 className="font-display text-center text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
              PERGUNTAS FREQUENTES
            </h2>
            <p className="mt-2 text-center text-sm text-white/95 sm:text-base">
              Tire suas dúvidas antes de garantir o seu material
            </p>

            <Suspense fallback={<div className="mt-8 min-h-[780px] w-full" aria-hidden="true" />}>
              <FaqAccordion />
            </Suspense>

            <button
              type="button"
              onClick={rolarParaPlanos}
              className="font-display mt-10 inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#188536] px-7 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FE000] sm:px-9 sm:text-base"
            >
              SIM, QUERO MINHAS 60 FICHAS AGORA! →
            </button>
          </div>
        </section>
      </main>

      {/* Popup de Oferta (abre somente ao clicar em "QUERO O PLANO BÁSICO") */}
      {popupAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-popup-oferta"
          onClick={() => setPopupAberto(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-white p-6 text-center text-[#0B2745] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupAberto(false)}
              aria-label="Fechar oferta especial"
              className="absolute top-3 right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-lg font-bold text-[#0B2745]/80 transition-colors hover:bg-[#F7F7F7] hover:text-[#0B2745] focus-visible:outline-2 focus-visible:outline-[#0B2745]"
            >
              ✕
            </button>

            <span className="inline-flex items-center rounded-full bg-[#E5232D] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
              ESPERA! OFERTA ESPECIAL
            </span>

            <h2
              id="titulo-popup-oferta"
              className="font-display mt-4 text-xl font-extrabold uppercase leading-tight text-[#0B2745] sm:text-2xl"
            >
              LEVE O PLANO COMPLETO POR APENAS R$ 22,90
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#0B2745] sm:text-base">
              Você escolheu o Plano Básico por R$ 17,90. Por só <strong>R$ 5,00 a mais</strong>, leve
              o <strong>Plano Completo com os 6 bônus</strong> — calculadora de precificação,
              simulador Simples puro x híbrido, kit de mensagens, pack imprimível, atualizações de
              2027 e planilha de caixa — por <strong>R$ 22,90</strong> em vez de R$ 27,90.
            </p>

            <div className="mt-5">
              <p className="text-base font-semibold text-[#0B2745]/75 line-through tabular-nums">
                R$ 27,90
              </p>
              <p className="font-display mt-0.5 text-4xl font-black text-[#15803D] tabular-nums">
                R$ 22,90
              </p>
              <p className="mt-1 text-xs text-[#0B2745]/85 tabular-nums sm:text-sm">
                ou 3x de R$ 8,27 no cartão
              </p>
            </div>

            <a
              href={urlCheckoutPopup}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#188536] px-6 py-3.5 text-center text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(24,133,54,0.35)] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#146D2B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2745] sm:text-base"
            >
              SIM, QUERO O COMPLETO POR R$ 22,90
            </a>

            <a
              href={urlCheckoutBasico}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block py-2 text-xs text-[#0B2745]/80 underline transition-colors hover:text-[#0B2745] sm:text-sm"
            >
              Não, obrigado. Quero só o Plano Básico por R$ 17,90
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
