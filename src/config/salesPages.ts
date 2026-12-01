import type { ProblemIlloName } from "@/components/sales/ProblemIllo";
import type { IconName } from "@/components/ui/Icon";

/**
 * Conteúdo das páginas de venda das formações (/formacoes/[id]).
 * Só as formações listadas aqui ganham página própria e o botão "Ver detalhes" no card.
 * Preço, professor, módulos e status vêm de src/config/courses.ts (ou do admin).
 */

/** um módulo da formação; `items` são os títulos das aulas e `lessons` sai da contagem deles */
export type SalesModule = {
  title: string;
  items: string[];
  tag?: string;
  icon?: IconName;
  /** duração do módulo em minutos (aparece ao lado do número de aulas) */
  minutes?: number;
  /** número de aulas quando os títulos ainda não foram definidos (items vazio): a página mostra "lista de aulas em breve" */
  count?: number;
};

/** total de aulas do curso principal (cada item de módulo é uma aula) */
/** aulas de um módulo: os títulos listados ou, se ainda não houver títulos, o número informado em `count` */
export const moduleLessons = (m: SalesModule) => Math.max(m.items.length, m.count ?? 0);
export const lessonCount = (modules: SalesModule[]) => modules.reduce((n, m) => n + moduleLessons(m), 0);

/**
 * Layout novo (v2) da página de venda, com textos curtos (Culto ao Vivo e Redes, rascunhos de 01/12/2026, fora do Google).
 * Os demais dados (módulos, provas, preço, fotos, bônus) vêm dos campos normais da página.
 */
export type SalesV2 = {
  subheadline: string;
  /** pares de problema e solução, com a animação do ícone */
  compare: { before: string; after: string; anim: "spin" | "eq" | "grid" | "people" | "wifi" | "cable" | "cart" }[];
  /** textos curtos das fotos do monitor (mesma ordem de inside.frames) */
  frameTexts: string[];
  /** títulos curtos das avaliações, pelo nome do aluno */
  proofTitles: Record<string, string>;
  /** legenda depois do nome (padrão: "aluno do curso") */
  proofCaptions?: Record<string, string>;
  /** nome curto do bônus (módulo extra) */
  bonusTitle?: string;
  /** itens da oferta depois da contagem de aulas */
  offerItems: string[];
  /** miniaturas dos bônus na oferta (mesma ordem das imagens de materials.items) */
  bonusCards?: { tag: string; title: string }[];
  /** frase do popup de saída (no lugar de exitPitch) */
  exitPitch?: string;
  /** diagrama da rede: equipamentos ligados ao switch, com o IP (rua + casa) */
  devices?: { name: string; ip: string }[];
  /** linhas do terminal animado: [texto, tipo] */
  terminal?: { text: string; kind?: "cmd" | "out" | "ok" }[];
  /** perguntas visíveis na página (e só elas no FAQPage) */
  faq: { question: string; answer: string }[];
  /**
   * Preço só desta página nova (no lugar do preço do curso), ainda promocional em relação ao preço cheio (priceFrom),
   * sem prazo e sem contagem. Pedido do Jonas em 01/12/2026: o preço novo vale só nas páginas novas.
   */
  pricing?: { price: number; label: string; installments?: { count: number; value: number } };
};

export type SalesPage = {
  /** título principal (promessa) */
  headline: string;
  subheadline: string;
  /**
   * Vídeo de vendas: link do YouTube (pode ser Shorts) ou arquivo .mp4 (ex.: "/videos/redes-para-igrejas.mp4",
   * guardado em /public/videos/). Vazio = espaço reservado "vídeo em breve".
   */
  videoUrl: string;
  /** capa do vídeo .mp4 (imagem em /public); no YouTube a capa vem de lá */
  videoPoster?: string;
  /** vídeo em pé (9:16): no celular ocupa quase a tela toda, com o aviso para rolar abaixo */
  videoVertical?: boolean;
  /** arte animada no lugar do vídeo enquanto ele não existe ("streamdeck" = painel de botões com palco e OBS) */
  heroArt?: "streamdeck";
  /** sem vídeo nem ilustração no topo (no celular e no computador): o topo fica só com o texto */
  hideVideo?: boolean;
  /** no celular, o vídeo começa sozinho sem som; um toque liga o som (só .mp4) */
  videoAutoplay?: boolean;
  /** cor de destaque da página ("red" = vermelho, como a marca do Companion); sem isso, azul */
  theme?: "red";
  /** logo oficial do produto (arquivo enviado pelo Jonas, em /public/images/formacoes/); aparece no topo */
  productLogo?: { src: string; alt: string; width: number; height: number };
  /** texto do parcelamento quando o valor da parcela ainda não está definido (ex.: "em até 8x no cartão") */
  installmentsNote?: string;
  /** destaque curto logo abaixo do subtítulo (responde a principal objeção) */
  heroNote?: { icon: IconName; text: string };
  /** card de outra formação que complementa esta (link interno) */
  complement?: { kicker: string; title: string; text: string; points: string[]; href: string; cta: string };
  /** pixel da UTMify desta página (id que vem no script da UTMify) */
  utmifyPixelId?: string;
  /** imagem de compartilhamento (WhatsApp, redes): arquivo em /public */
  ogImage?: string;
  /** frase do popup de saída ("Você está a um passo de ...") */
  exitPitch?: string;
  /**
   * Layout novo (v2) da página, com textos curtos. Só a Culto ao Vivo tem, por enquanto (rascunho de 01/12/2026,
   * em /formacoes/culto-ao-vivo-v2, fora do Google). Os demais dados (módulos, provas, preço, fotos) vêm dos campos normais.
   */
  v2?: SalesV2;
  /** frases de promessa em destaque, logo depois dos números (cartões grandes com ícone) */
  highlights?: { icon: IconName; title: string; text: string }[];
  /** "além das aulas": comunidade e curso que cresce (cartões com mini-ilustração) */
  extras?: {
    title: string;
    items: {
      art: "community" | "updates";
      tag: string;
      title: string;
      text: string;
      /** linha do tempo própria (só no "updates"): etapas já feitas acesas, a próxima pulsando */
      timeline?: { label: string; done?: boolean }[];
    }[];
  };
  /** o que a formação controla/integra: grade de cartões com ícone */
  integrations?: {
    title: string;
    items: { icon: IconName; name: string; what: string }[];
    /** etiqueta pequena acima do título (padrão: "Um painel, tudo junto") */
    kicker?: string;
    /** ilustração ao lado dos cartões: painel de botões ou cabine de transmissão */
    art?: "streamdeck" | "live";
    /** meia-lua de logos girando em volta do título; logo = arquivo em /public/images/logos/ (sem fundo) */
    orbit?: { name: string; logo?: string }[];
    /** aviso pequeno no fim da seção (ex.: sem parceria com as marcas) */
    note?: string;
  };
  /** proporção real do vídeo (largura e altura em pixels); sem isso, usa 9:16 no vertical e 16:9 no horizontal */
  videoSize?: { width: number; height: number };
  /** situações em que o aluno se reconhece hoje e como ficam depois da formação */
  /** situações "hoje × depois", cada uma com um ícone próprio */
  compare: { before: string; after: string; icon?: IconName; illo?: ProblemIlloName }[];
  /** argumento de valor, logo acima da oferta: quanto custa não saber */
  value: { title: string; text: string };
  /** frase-ponte depois das dores */
  bridge?: string;
  /** título do chamado final */
  finalTitle: string;
  /** frase curta acima do botão final */
  finalNote?: string;
  /** versículo em destaque (use poucos: a página não é um devocional) */
  verse?: { text: string; ref: string; note?: string };
  /**
   * Promoção (o preço "de/por" vem da formação: priceFrom e price).
   * `endsAt` é opcional: com data, o site mostra a contagem regressiva e volta ao preço cheio no fim do prazo;
   * sem data, mostra só o selo e o desconto, sem contagem.
   */
  promo?: { label: string; endsAt?: string };
  /** detalhe de cada módulo (mesma ordem de course.topics); tag opcional, ex.: "Aula prática" */
  modules: SalesModule[];
  /** módulo bônus lançado depois do curso principal: aparece à parte e não entra na contagem de módulos e aulas */
  /** módulo bônus/extra (fora da contagem); `label` aparece junto da contagem de aulas (ex.: "bônus Reaper") */
  extraModule?: SalesModule & { note: string; label?: string };
  /** projeto prático do último módulo, em destaque dentro da lista de módulos */
  capstone?: {
    badge: string;
    title: string;
    text: string;
    chain: { name: string; what: string }[];
  };
  /** seção ilustrada "por dentro das aulas" */
  inside?: {
    title: string;
    topology: string;
    dhcp: { title: string; text: string };
    terminal: { title: string; text: string };
    /**
     * Frames REAIS das aulas (em /public/images/formacoes/). Quando existem, entram no lugar das ilustrações:
     * aparecem numa grade de 2 colunas (1 no celular), todos em 16:9.
     */
    /** sem `src`: espaço reservado ("imagem real em breve") até chegarem as imagens do curso */
    frames?: { src?: string; alt: string; width: number; height: number; title: string; text: string; icon?: IconName }[];
  };
  /**
   * Materiais inclusos (apostila, planilha...). `image` é a foto ou captura REAL do material,
   * guardada em /public/images/formacoes/. Sem imagem, o card mostra só o texto.
   */
  materials?: {
    /** "Bônus inclusos" quando os materiais são apresentados como bônus */
    kicker?: string;
    /** true = não mostra a seção própria dos materiais; eles aparecem só como bônus na oferta */
    hideSection?: boolean;
    title: string;
    lead: string;
    items: {
      tag: string;
      icon?: IconName;
      title: string;
      text: string;
      /** como o material aparece na lista "O que você leva" (só para o que não está no campo "Inclui" da formação) */
      offerLine?: string;
      /**
       * Material apresentado como bônus: nome na lista "O que você leva" (com o selo "Bônus").
       * `replaces` = trecho do campo "Inclui" da formação que fala do mesmo material (some da lista para não repetir).
       */
      bonus?: { line: string; replaces?: string };
      image?: { src: string; alt: string; width: number; height: number };
    }[];
  };
  forWho: { icon: IconName; text: string }[];
  /** false = esconde a seção "Para quem é" (o conteúdo pode ir para o FAQ) */
  showForWho?: boolean;
  /** false = esconde a seção de depoimentos ("Quem já fez"), mesmo com depoimentos no painel */
  showTestimonials?: boolean;
  /**
   * SEO: título e descrição que aparecem no Google (com os termos que as pessoas pesquisam),
   * a linha acima do título da página e os assuntos do curso nos dados estruturados.
   */
  seo?: { title: string; description: string; kicker?: string; keywords?: string[] };
  /** texto do preço à vista (ex.: "no Pix" → "R$ 67 no Pix ou 12x de R$ 6,93"); sem ele, "à vista ou 12x … no cartão" */
  cashLabel?: string;
  /** um texto só em todos os botões de compra: "Quero por R$ 67" (o valor acompanha o preço da formação) */
  ctaWithPrice?: boolean;
  /** selos de garantia e certificado no bloco de preço */
  seals?: boolean;
  /** barra fixa do celular só com o botão, na largura toda: "<preço> • <texto>" (ex.: "R$ 67 • Quero me inscrever") */
  stickyLabel?: string;
  /** número de alunos no topo (ex.: "+60 alunos"); use só número real, conferido nas vendas */
  studentsLabel?: string;
  /**
   * "Provas reais": depoimentos de alunos escritos aqui no código (com o nome autorizado pelo Jonas).
   * Quando existem, a seção mostra só estes (os depoimentos do painel ficam de fora).
   */
  proofs?: { title?: string; text: string; name: string; role?: string; /** nota que o aluno deu (1 a 5) */ rating?: number }[];
  /** faixa de números abaixo do topo (visualizações, vídeos, aulas, garantia); false = some */
  showProof?: boolean;
  /** faixa de confiança logo abaixo do topo: nota dos alunos, acesso vitalício e garantia */
  trust?: { rating: string };
  /** "O que você vai aprender": promessa simples + lista de temas, logo abaixo da faixa de confiança */
  learn?: { title: string; items: string[]; bonus?: string };
  /** seção "Você se reconhece?" (hoje × depois da formação); false = some */
  showCompare?: boolean;
  notForWho: string[];
  faq: { question: string; answer: string }[];
};

export const SALES_PAGES: Record<string, SalesPage> = {
  "redes-para-igrejas": {
    seo: {
      title: "Curso de Redes para Igrejas: Wi-Fi, NDI e câmeras PTZ",
      description:
        "Curso de redes para igrejas e iniciantes: IP, DHCP, switch, roteador e Wi-Fi que não cai no culto, explicados do zero, com NDI, câmera IP PTZ e OBS Studio na rede. Online, com certificado de 6 horas.",
      kicker: "Curso de redes para igrejas",
      keywords: [
        "curso de redes",
        "curso de redes para iniciantes",
        "redes para igrejas",
        "Wi-Fi para igreja",
        "Wi-Fi caindo no culto",
        "NDI",
        "OBS NDI",
        "câmera IP PTZ",
        "switch PoE",
        "rede para transmissão de culto",
        "roteador Vivo Claro TP-Link",
      ],
    },
    // pixel da UTMify (script enviado pelo Jonas em 20/10/2026); carrega sempre
    utmifyPixelId: "6ad77e62256bb057ce2da149",
    // layout novo com textos curtos (pacote do Jonas de 01/12/2026), em teste em /formacoes/redes-para-igrejas-v2
    v2: {
      // R$ 70 (Black November + R$ 17)
      pricing: { price: 70, label: "Preço promocional" },
      subheadline: "Entenda a rede por trás da câmera, da mesa e da live. Sem depender de TI.",
      compare: [
        { before: "Wi-Fi caindo no meio do culto", after: "Rede da técnica separada dos visitantes", anim: "wifi" },
        { before: "Desligar e ligar tudo de novo", after: "Saber onde está o problema", anim: "spin" },
        { before: "Câmera travando no cabo longo", after: "Vídeo pela rede, com NDI", anim: "cable" },
        { before: "Comprar sem saber se funciona", after: "Switch, roteador e cabo certos", anim: "cart" },
      ],
      frameTexts: [
        "Cada conceito vira um desenho simples.",
        "O que digitar e como ler a resposta.",
        "Câmeras, telas e outras fontes no OBS.",
        "Portas, cabos e LEDs de perto.",
      ],
      proofTitles: {
        "Nathalia Dantas": "Achava que era só para profissionais de TI.",
        "Adilson L.": "Até me interessei pelo tema.",
        "Ricardo M.": "O Jonas responde as dúvidas muito rápido.",
      },
      proofCaptions: { "Nathalia Dantas": "aluna do curso" },
      offerItems: ["Projeto final com OBS, NDI e PTZ", "Certificado de 6 horas", "Comunidade para tirar dúvidas", "Acesso vitalício"],
      bonusCards: [
        { tag: "Bônus 1 · PDF", title: "A cola do técnico" },
        { tag: "Bônus 2 · Planilha", title: "Documentação da rede" },
      ],
      exitPitch: "Você está a um passo de parar de reiniciar tudo.",
      // IPs de exemplo; o .148 é o da aula "A regra de ouro"
      devices: [
        { name: "Câmera PTZ", ip: "192.168.0.148" },
        { name: "Mesa digital", ip: "192.168.0.20" },
        { name: "PC da live", ip: "192.168.0.10" },
        { name: "PC da projeção", ip: "192.168.0.11" },
      ],
      terminal: [
        { text: "C:\\> ping 192.168.0.148", kind: "cmd" },
        { text: "Resposta de 192.168.0.148: bytes=32 tempo<1ms TTL=64" },
        { text: "Resposta de 192.168.0.148: bytes=32 tempo<1ms TTL=64" },
        { text: "Resposta de 192.168.0.148: bytes=32 tempo<1ms TTL=64" },
        { text: "A câmera respondeu. O problema não é a rede.", kind: "ok" },
      ],
      faq: [
        { question: "Preciso saber alguma coisa de rede antes?", answer: "Não. Começa do zero, com exemplos reais de culto." },
        {
          question: "O curso ajuda com o Wi-Fi da igreja que cai no culto?",
          answer: "Sim. Tem um módulo inteiro de Wi-Fi: canais, sinal, mesh e a rede de visitantes separada da técnica.",
        },
        { question: "Ensina a ligar câmera IP PTZ e NDI no OBS Studio?", answer: "Sim. NDI, PTZ no OBS e um projeto final com áudio e vídeo NDI." },
        { question: "Mostra como configurar o roteador?", answer: "Sim. Vivo, Claro e TP-Link, na prática." },
        { question: "Preciso de algum equipamento?", answer: "Só um computador e a rede de casa ou da igreja." },
        {
          question: "Tem certificado?",
          answer: "Sim, de 6 horas. Estudantes de TI podem usar como horas complementares, conforme as regras da faculdade.",
        },
        { question: "Posso parcelar?", answer: "Sim, no cartão. As parcelas aparecem no checkout da Hotmart." },
        { question: "E se eu não gostar?", answer: "Você tem 7 dias de garantia, com reembolso de 100%." },
      ],
    },
    headline: "Pare de reiniciar tudo e torcer para funcionar.",
    subheadline: "Entenda a rede por trás da câmera, da mesa e da live, e resolva os problemas do culto sem depender de TI.",
    // vídeo de apresentação (versão provisória enviada pelo Jonas em 09/10/2026), convertido para a web:
    // 720x1218, 30 fps, H.264 + AAC, ~13 MB, em /public/videos/
    videoUrl: "/videos/redes-para-igrejas.mp4",
    videoPoster: "/images/formacoes/redes-video-capa.jpg",
    videoVertical: true,
    videoSize: { width: 720, height: 1218 },
    // promoção prorrogada até domingo 06/12/2026 à meia-noite (pedido do Jonas em 30/11/2026);
    // a contagem mostra o tempo até a meia-noite de cada dia (ver COUNTDOWN_DAILY em config/site.ts);
    // depois do prazo o site volta sozinho ao preço cheio (priceFrom)
    promo: { label: "Preço Black November", endsAt: "2026-12-06T23:59:59-03:00" },
    // faixa de números e seção "Você se reconhece?": removidas a pedido do Jonas (29/10/2026)
    showProof: false,
    // promessa + temas (prévia aprovada pelo Jonas antes de publicar)
    learn: {
      title: "Aprenda a rede da igreja do zero, sem ser de TI.",
      items: [
        "Como a rede da igreja funciona",
        "IP, DHCP, máscara e gateway",
        "IP fixo ou automático",
        "Comandos ipconfig e ping",
        "Roteador, switch e access point",
        "Cabos de rede e limites de HDMI, USB e SDI",
        "PoE: energia e dados no mesmo cabo",
        "Wi-Fi 2,4 GHz e 5 GHz e canais",
        "Rede de visitantes separada da técnica",
        "NDI Full, HX2 e HX3",
        "Câmera PTZ na rede e no OBS",
        "OBS pelo WebSocket e Bitfocus Companion",
        "Roteadores Vivo, Claro e TP-Link na prática",
        "Planejar a rede da igreja e introdução ao Dante",
        "Projeto final: OBS, NDI e PTZ",
      ],
    },
    // faixa de confiança (pedido do Jonas em 17/11/2026; nota informada por ele)
    trust: { rating: "4.9" },
    showCompare: false,
    compare: [
      { icon: "plug", illo: "cable", before: "Usa cabo HDMI ou USB longo, com extensão, e não sabe por que a câmera fica travando.", after: "Conhece o limite de cada tipo de cabo e passa a levar as câmeras pela rede, com NDI." },
      { icon: "refresh", illo: "restart", before: "A solução de sempre é desligar e ligar tudo de novo, e torcer.", after: "Você entende o que acontece entre a câmera, o switch e o computador da live." },
      { icon: "cart", illo: "buy", before: "Compra equipamento sem saber se vai funcionar.", after: "Entende o que cada switch, roteador, cabo e câmera faz antes de comprar." },
      { icon: "users", illo: "automate", before: "Precisa de uma equipe grande de voluntários para operar os cultos.", after: "Conhece os protocolos de rede que ligam mesa, live, iluminação e projeção, e ganha coragem para automatizar o culto com o Companion." },
    ],
    value: {
      title: "Quanto custa não entender de rede?",
      text: "Uma live fora do ar ou uma visita técnica de emergência custam mais do que esta formação.",
    },
    extras: {
      title: "Você não vai aprender sozinho.",
      items: [
        {
          art: "community",
          tag: "Comunidade",
          title: "Tire dúvidas e troque com outras igrejas.",
          text: "Uma comunidade com técnicos de outras igrejas: dúvidas, ideias e a experiência de quem está montando a mesma rede.",
        },
        {
          art: "updates",
          tag: "Novas aulas",
          title: "Saiba quando sair aula nova.",
          timeline: [
            { label: "Lançamento", done: true },
            { label: "Novas aulas", done: true },
            { label: "Atualizações chegando" },
          ],
          text: "Quando uma aula nova for lançada, você recebe o aviso na comunidade.",
        },
      ],
    },
    finalTitle: "O próximo culto pode começar sem susto na rede.",
    finalNote: "Fazer o melhor para Deus também passa pela técnica.",
    verse: {
      text: "Tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor.",
      ref: "Colossenses 3:23",
    },
    // Relação final de aulas da Hotmart (18/10/2026): 10 módulos, 44 vídeos (numeração até a 50).
    // Cada item é um vídeo; "12, 13" e "31, 32" são um vídeo só. A Aula 0 é grátis no YouTube.
    modules: [
      {
        title: "Entendendo redes",
        icon: "network",
        items: ["O que é uma rede?", "Rede local x Internet", "Como os equipamentos se comunicam", "A rede de uma igreja atualizada"],
      },
      {
        title: "IP na prática",
        icon: "hash",
        items: ["O que é um endereço IP?", "DHCP: quem entrega os IPs", "IP automático x IP fixo", "Máscara e gateway", "DNS", "A regra de ouro"],
      },
      {
        title: "Comandos essenciais",
        icon: "terminal",
        tag: "Aula prática",
        items: ["Abrindo o terminal", "ipconfig e ping", "DNS pelo terminal", "Configuração de rede privada no Windows", "A cola do técnico"],
      },
      {
        title: "Equipamentos, cabos e PoE",
        icon: "plug",
        tag: "Aula prática",
        items: [
          "Modem, roteador, switch e AP",
          "Por dentro do roteador",
          "Entendendo o switch",
          "Cabos de rede",
          "Rede, HDMI, USB e SDI: distância e limites",
          "PoE: energia e dados em um único cabo",
        ],
      },
      {
        title: "Wi-Fi na igreja",
        icon: "wifi",
        tag: "Aula prática",
        items: [
          "Como o Wi-Fi funciona: 2,4 GHz x 5 GHz",
          "Canais, largura e sinal",
          "Repetidor, mesh e access point",
          "Rede de membros/visitantes x rede principal",
        ],
      },
      {
        title: "NDI e câmeras PTZ",
        icon: "video",
        tag: "Aula prática",
        items: [
          "Protocolo NDI: vídeo pela rede",
          "NDI Full, HX2 e HX3",
          "Câmeras PTZ",
          "Configurando uma PTZ no OBS Studio + plugin de controle remoto",
        ],
      },
      {
        title: "Introdução às automações na igreja (OBS Studio + Bitfocus Companion)",
        icon: "sliders",
        tag: "Aula prática",
        items: [
          "Portas, TCP e UDP, protocolos",
          "WebSocket do OBS Studio: controle remotamente as cenas da live",
          "Introdução ao Bitfocus Companion (automações, atalhos e Stream Deck)",
          "Bitfocus Companion: demonstração prática",
        ],
      },
      {
        title: "Roteadores na prática",
        icon: "server",
        tag: "Aula prática",
        items: [
          "Configurando o roteador/modem da Vivo: acesso, DHCP, reserva, portas, Wi-Fi e modo bridge",
          "Configurando o roteador da Claro",
          "Configurando um roteador TP-Link",
        ],
      },
      {
        title: "Planejar a rede da igreja + introdução ao Dante",
        icon: "clipboardCheck",
        items: [
          "Levantamento e dimensionamento",
          "Endereçamento e segmentação da rede + planilha para download",
          "Equipamentos de referência",
          "Introdução ao Dante",
          "Diagnósticos",
        ],
      },
      {
        title: "Prática: OBS, NDI e PTZ",
        icon: "monitorPlay",
        tag: "Projeto final",
        items: ["Preparando o ambiente", "Preparando a rede e o computador", "Montando uma cena no OBS Studio com áudio e vídeo NDI"],
      },
    ],
    inside: {
      title: "Veja como são as aulas.",
      topology:
        "A cabine como ela é: a internet chega ao roteador e leva a live para o YouTube; o switch liga câmeras PTZ, mesa digital e os computadores da live e da projeção; no Wi-Fi da técnica ficam o celular como câmera e o tablet que controla a mesa de som. Cada equipamento com o seu endereço.",
      dhcp: {
        title: "DHCP ou IP fixo, direto no equipamento",
        text: "Você aprende a abrir a tela de rede de uma câmera ou mesa, entender cada campo e decidir quando o endereço deve ser fixo.",
      },
      terminal: {
        title: "Os comandos que resolvem",
        text: "ipconfig, ping e arp, mostrados na tela e explicados linha por linha: o que digitar e como ler a resposta.",
      },
      // frames reais das aulas, enviados pelo Jonas em 08/10/2026
      frames: [
        {
          src: "/images/formacoes/redes-aula-regra-de-ouro.jpg",
          alt: "Slide da aula A regra de ouro: o IP 192.168.0.148 dividido em rua (192.168.0) e casa (148), com duas ruas diferentes que têm uma casa de mesmo número",
          width: 1600,
          height: 900,
          icon: "book",
          title: "Analogias fáceis",
          text: "Cada conceito vira um desenho simples.",
        },
        {
          src: "/images/formacoes/redes-aula-terminal-ping.jpg",
          alt: "Prompt de comando do Windows com o resultado do ipconfig e um ping respondendo, gravado durante a aula",
          width: 1598,
          height: 858,
          icon: "terminal",
          title: "Comandos na tela",
          text: "O que digitar e como ler a resposta.",
        },
        {
          src: "/images/formacoes/redes-aula-ndi-obs.jpg",
          alt: "Propriedades de uma fonte NDI no OBS, recebendo a imagem da câmera PTZ principal da igreja",
          width: 1600,
          height: 899,
          icon: "video",
          title: "NDI na prática",
          text: "Câmeras, telas e outras fontes no OBS.",
        },
        {
          src: "/images/formacoes/redes-aula-equipamentos.jpg",
          alt: "Equipamentos de rede num rack, com cabos ligados nas portas e os LEDs de link acesos",
          width: 1400,
          height: 923,
          icon: "server",
          title: "Equipamento real",
          text: "Portas, cabos e LEDs de perto.",
        },
      ],
    },
    materials: {
      kicker: "Bônus inclusos",
      // seção com as prévias retirada a pedido do Jonas (09/10/2026); os bônus continuam listados na oferta
      hideSection: true,
      title: "Dois bônus para a mesa da técnica.",
      lead: "Já inclusos na formação, sem custo a mais.",
      items: [
        {
          tag: "Bônus 1 · PDF para imprimir",
          icon: "fileText",
          title: "A cola do técnico",
          // no campo "Inclui" da formação ela aparece como "Apostila de comandos e dicas rápidas..."
          bonus: { line: "A cola do técnico (PDF)", replaces: "apostila" },
          text: "Os comandos certos para cada problema, no Windows e no Linux, e um diagnóstico rápido por sintoma.",
          image: { src: "/images/formacoes/redes-cola-do-tecnico.jpg", alt: "Primeira página da cola do técnico, com a tabela “Qual comando responde qual pergunta” no Windows e no Linux", width: 1600, height: 1067 },
        },
        {
          tag: "Bônus 2 · Planilha",
          icon: "sheet",
          title: "Documentação de rede da igreja",
          text: "Cada equipamento com o seu IP. Avisa IP duplicado e mostra os endereços livres.",
          bonus: { line: "Planilha de documentação da rede" },
          image: { src: "/images/formacoes/redes-planilha-mapa-de-ips.jpg", alt: "Aba Mapa de IPs da planilha, mostrando quais endereços da rede estão em uso e quais estão livres", width: 1600, height: 1067 },
        },
      ],
    },
    // seção "Quem já fez" retirada a pedido do Jonas (09/10/2026); os depoimentos continuam no painel
    showTestimonials: false,
    // 67 vendas aprovadas do Redes na Hotmart até 01/11/2026 (sem compras de teste)
    studentsLabel: "+60 alunos",
    // provas reais (enviadas pelo Jonas em 02/11/2026; só a ortografia corrigida, palavras do aluno; nota 5 confirmada pelo Jonas)
    proofs: [
      {
        title: "Aprendi muita coisa que nunca imaginei que conseguiria.",
        text: "Muito bom! Aprendi muita coisa que nunca imaginei que conseguiria, pois achava que era só para profissionais de T.I.",
        name: "Nathalia Dantas",
        rating: 5,
      },
      {
        title: "Até me interessei pelo tema e comecei a estudar outras coisas.",
        text: "Legal demais, até me interessei pelo tema e comecei a estudar outras coisas.",
        name: "Adilson L.",
        rating: 5,
      },
      {
        title: "O Jonas responde as dúvidas muito rapidamente.",
        text: "Muito bom, inclusive o Jonas responde as dúvidas muito rapidamente.",
        name: "Ricardo M.",
        rating: 5,
      },
    ],
    // seção "Para quem é" retirada (10/10/2026): o conteúdo foi para o FAQ; o professor fica ao lado do FAQ
    showForWho: false,
    forWho: [
      { icon: "headphones", text: "Voluntários de áudio, vídeo, live, projeção e luz." },
      { icon: "video", text: "Quem opera NDI, PTZ, OBS ou mesa digital." },
      { icon: "userCheck", text: "Líderes que organizam a técnica da igreja." },
      { icon: "graduation", text: "Quem nunca estudou redes." },
    ],
    notForWho: [
      "Quem quer virar administrador de redes corporativas.",
      "Quem busca VLAN e QoS a fundo (ficam para o Curso 2).",
    ],
    faq: [
      {
        question: "Para quem é a formação?",
        answer: "Voluntários de áudio, vídeo, live, projeção e luz, quem opera NDI, PTZ, OBS ou mesa digital e líderes que organizam a técnica.",
      },
      {
        question: "Preciso saber alguma coisa de rede antes?",
        answer: "Não. Começa do zero, com exemplos reais de culto.",
      },
      {
        question: "Como são as aulas?",
        answer: "44 videoaulas gravadas em 10 módulos, com demonstrações na tela e projeto final com OBS, NDI e PTZ. Acesso vitalício, no computador ou celular.",
      },
      {
        question: "E se eu tiver dúvidas durante as aulas?",
        answer: "Na comunidade de alunos: você tira dúvidas, troca experiências com técnicos de outras igrejas e recebe o aviso quando sair aula nova.",
      },
      {
        question: "O curso ensina Dante e Bitfocus Companion?",
        answer: "Como introdução: o módulo 7 tem duas aulas de Bitfocus Companion (o que é e uma demonstração prática) e o módulo 9 tem uma introdução ao Dante. Os dois terão formações próprias, mais completas.",
      },
      {
        question: "O curso ajuda com o Wi-Fi da igreja que cai no culto?",
        answer: "Sim. O módulo 5 é todo de Wi-Fi na igreja: 2,4 GHz x 5 GHz, canais e sinal, repetidor x mesh x access point e a separação entre a rede de membros e visitantes e a rede principal da técnica.",
      },
      {
        question: "Ensina a ligar câmera IP PTZ e NDI no OBS Studio?",
        answer: "Sim. O módulo 6 explica o NDI (Full, HX2 e HX3) e as câmeras PTZ e mostra como configurar uma PTZ no OBS Studio com plugin de controle remoto. O projeto final monta uma cena no OBS com áudio e vídeo NDI.",
      },
      {
        question: "Mostra como configurar o roteador?",
        answer: "Sim. O módulo 8 configura na prática o roteador/modem da Vivo, o da Claro e um roteador TP-Link: acesso, DHCP, reserva de IP, portas, Wi-Fi e modo bridge.",
      },
      {
        question: "Preciso de algum equipamento?",
        answer: "Só um computador e a rede de casa ou da igreja.",
      },
      {
        question: "Serve para igreja pequena?",
        answer: "Sim. Os fundamentos valem para qualquer tamanho de igreja.",
      },
      {
        question: "Tem certificado?",
        answer: "Sim. Ao concluir, você recebe um certificado de 6 horas, que estudantes de TI podem usar como horas complementares (confira as regras da sua faculdade).",
      },
      {
        question: "Posso parcelar?",
        answer: "Sim, no cartão. As parcelas aparecem no checkout da Hotmart.",
      },
      {
        question: "E se eu não gostar?",
        answer: "Você tem 7 dias de garantia, com reembolso de 100%.",
      },
      {
        question: "Para quem a formação não é?",
        answer: "Para quem quer virar administrador de redes corporativas ou busca VLAN e QoS a fundo (esses temas ficam para o Curso 2).",
      },
    ],
  },

  // Bitfocus Companion (13/10/2026): página só pelo link direto (fora das listas, ver UNLISTED_COURSE_IDS).
  // Sem link da Hotmart ainda: os botões levam ao direct ("Quero ser avisado").
  "bitfocus-companion": {
    headline: "Um botão. O culto inteiro.",
    subheadline: "Cena do OBS, câmera, mesa, letra e luz comandados juntos pelo Companion, num Stream Deck, celular ou tablet.",
    // vídeo de vendas (vertical, como o de Redes): coloque o arquivo em /public/videos/ e preencha videoUrl/videoPoster/videoSize
    videoUrl: "",
    videoVertical: true,
    theme: "red",
    exitPitch: "Você está a um passo de rodar o culto inteiro num toque.",
    heroNote: { icon: "smartphone", text: "Não precisa comprar Stream Deck: funciona no celular, tablet ou navegador." },
    installmentsNote: "em até 8x no cartão",
    promo: { label: "Preço especial de lançamento" },
    highlights: [
      {
        icon: "users",
        title: "Precise de menos voluntários para operar o culto.",
        text: "Otimize as funções na sua igreja: o painel faz o trabalho repetitivo e a equipe fica livre para o que importa.",
      },
      {
        icon: "lightbulb",
        title: "Iluminação 100% automática durante o culto.",
        text: "Aprenda a automatizar toda a iluminação da sua igreja: no Louvor, no Momento da Palavra e em todo o culto.",
      },
    ],
    compare: [
      { icon: "users", illo: "automate", before: "Uma pessoa em cada programa, e o culto depende de todo mundo acertar junto.", after: "Um toque troca a cena, chama a letra e acende a luz, na ordem certa." },
      { icon: "video", illo: "ptz", before: "A câmera chega atrasada no pregador.", after: "Preset da câmera e cena certa no mesmo botão." },
      { icon: "clock", illo: "timer", before: "A pregação estoura o tempo e ninguém percebe.", after: "Cronômetro na tecla e luz que pisca quando o tempo acaba." },
      { icon: "grid", illo: "panel", before: "Só uma pessoa sabe operar a técnica.", after: "Painel por função, com cores que qualquer voluntário entende." },
    ],
    integrations: {
      title: "Tudo o que você vai controlar.",
      art: "streamdeck",
      note: "Não tenho parceria com a Bitfocus nem com essas marcas: elas aparecem aqui só para mostrar a compatibilidade. Marcas e logos pertencem aos seus donos.",
      // logos oficiais: colocar o PNG/SVG sem fundo em /public/images/logos/ e preencher "logo"
      orbit: [
        { name: "Holyrics" },
        { name: "SPresenter", logo: "/images/logos/spresenter.png" },
        { name: "OBS Studio" },
        { name: "grandMA2" },
        { name: "Lumikit" },
        { name: "Stream Deck" },
        { name: "Yamaha" },
        { name: "Behringer" },
        { name: "Soundcraft" },
      ],
      items: [
        { icon: "monitorPlay", name: "OBS Studio", what: "Cenas, fontes, áudio, live e gravação" },
        { icon: "presentation", name: "Holyrics", what: "Letras, Bíblia e avisos" },
        { icon: "presentation", name: "SPresenter", what: "Projeção, pelo caminho que funcionar" },
        { icon: "sliders", name: "Mesas de som digitais", what: "Mute, fader, cenas e medidores" },
        { icon: "video", name: "Câmeras PTZ", what: "Presets, velocidade e movimento" },
        { icon: "lightbulb", name: "grandMA2", what: "Executores e cues da iluminação" },
        { icon: "power", name: "Tomada e lâmpada", what: "Liga equipamentos e vira tally" },
        { icon: "code", name: "HTTP, OSC, TCP/UDP", what: "O que não tem módulo pronto" },
      ],
    },
    value: {
      title: "Quanto vale um culto sem correria na técnica?",
      text: "Menos gente apertando botão ao mesmo tempo, menos erro na hora que todo mundo vê.",
    },
    extras: {
      title: "Você não vai montar seu painel sozinho.",
      items: [
        {
          art: "community",
          tag: "Comunidade",
          title: "Tire dúvidas e troque projetos.",
          text: "Uma comunidade com quem também está montando o Companion na igreja: dúvidas, ideias e painéis compartilhados.",
        },
        {
          art: "updates",
          tag: "Sempre atualizado",
          title: "Um curso que cresce com o tempo.",
          text: "Novas aulas e atualizações conforme o Companion evolui, incluídas no seu acesso.",
        },
      ],
    },
    finalTitle: "O próximo culto pode rodar num toque.",
    // capstone: o projeto do módulo 7, em destaque logo abaixo dos módulos
    capstone: {
      badge: "Módulo 7 · Projeto",
      title: "Você monta o painel do culto completo.",
      text: "Do mapa do culto ao ensaio final, com página de emergência pronta.",
      chain: [
        { name: "Roteiro", what: "um botão por momento do culto" },
        { name: "Funções", what: "páginas por operador" },
        { name: "Emergência", what: "tela preta, mute geral, espera" },
        { name: "Ensaio", what: "checklist antes do culto" },
      ],
    },
    inside: {
      title: "Veja como são as aulas.",
      topology: "",
      dhcp: { title: "", text: "" },
      terminal: { title: "", text: "" },
      // espaços reservados: trocar por imagens reais das aulas quando estiverem prontas (src + width/height)
      frames: [
        { icon: "grid", alt: "Painel do culto no Stream Deck", width: 1600, height: 900, title: "Painel do culto", text: "Um botão por momento do culto." },
        { icon: "monitorPlay", alt: "Conexões do Companion com OBS, Holyrics e mesa", width: 1600, height: 900, title: "Conexões", text: "OBS, Holyrics, mesas digitais e câmeras." },
        { icon: "zap", alt: "Triggers e variáveis no Companion", width: 1600, height: 900, title: "Automação", text: "Triggers, variáveis e cronômetro." },
        { icon: "smartphone", alt: "Celular usado como painel do Companion", width: 1600, height: 900, title: "Qualquer tela", text: "Stream Deck, celular ou tablet." },
      ],
    },
    // aulas conforme o plano do curso (13/10/2026): 41 aulas em 8 módulos
    modules: [
      {
        title: "Começando",
        icon: "play",
        items: ["O Companion na igreja", "O mínimo de rede", "Preparando o computador", "Instalando o Companion", "Interface e primeira conexão"],
      },
      {
        title: "Botões",
        icon: "grid",
        items: ["Anatomia do botão", "Ações: press, release e long press", "Feedbacks e padrão de cores", "Steps", "Páginas, presets e organização"],
      },
      {
        title: "Conectando as aplicações",
        icon: "network",
        items: [
          "Módulos e conexões",
          "OBS a fundo",
          "Holyrics: conectar",
          "Holyrics: botões",
          "SPresenter",
          "Mesas de som digitais: conectar",
          "Mesas de som digitais: além do mute",
          "Câmeras PTZ",
          "grandMA2",
          "Tomada e lâmpada inteligente",
          "O que não tem módulo",
        ],
      },
      {
        title: "Variáveis e automação",
        icon: "zap",
        items: [
          "Variáveis no botão e como feedback",
          "Variáveis personalizadas e locais",
          "Expressões: o conceito",
          "Expressões: na prática",
          "Cronômetro de pregação",
          "Triggers",
          "Pré-culto automático",
        ],
      },
      {
        title: "Painéis",
        icon: "smartphone",
        items: ["Stream Deck e Stream Deck +", "Celular, tablet e navegador", "Vários operadores e Surface Groups"],
      },
      {
        title: "Operação remota",
        icon: "lock",
        items: ["Cenários e riscos", "Acesso por VPN", "Satellite"],
      },
      {
        title: "Projeto: o culto completo",
        icon: "clipboardCheck",
        tag: "Projeto final",
        items: ["Planejando o painel", "Página roteiro do culto", "Páginas por função e emergência", "Ensaio e checklist"],
      },
      {
        title: "Confiabilidade",
        icon: "shield",
        items: ["Backup e restauração", "Atualização e segurança", "Quando o botão não responde"],
      },
    ],
    forWho: [
      { icon: "headphones", text: "Quem opera áudio, vídeo, live, projeção ou luz." },
      { icon: "users", text: "Líderes que querem uma técnica mais simples de operar." },
    ],
    notForWho: ["Quem procura programação avançada de automação."],
    showForWho: false,
    showTestimonials: false,
    faq: [
      {
        question: "Preciso ter um Stream Deck?",
        answer: "Não. Celular, tablet ou navegador também viram painel (módulo 5).",
      },
      {
        question: "Preciso saber de redes?",
        answer: "Não. O módulo 1 ensina o mínimo de rede que o Companion precisa.",
      },
      {
        question: "Quais programas e equipamentos o curso mostra?",
        answer: "OBS, Holyrics, SPresenter, mesas de som digitais, câmeras PTZ, grandMA2, tomadas e lâmpadas inteligentes, e o que não tem módulo, por HTTP, OSC e TCP/UDP.",
      },
      {
        question: "Como são as aulas?",
        answer: "41 videoaulas gravadas em 8 módulos, com projeto final do culto completo.",
      },
      {
        question: "Posso parcelar?",
        answer: "Sim, em até 8x no cartão, pela Hotmart.",
      },
      {
        question: "E se eu não gostar?",
        answer: "Você tem 7 dias de garantia, com reembolso de 100%.",
      },
    ],
  },
  // Culto ao Vivo com Excelência: vendas abertas, listada em /formacoes desde 23/10/2026 (substitui "Áudio para Live").
  // Black November: R$ 67 (preço padrão R$ 117). Link de compra da Hotmart em src/config/courses.ts.
  "culto-ao-vivo-com-excelencia": {
    seo: {
      title: "Curso de OBS Studio para igrejas: transmissão de culto ao vivo no YouTube",
      description:
        "Curso de OBS Studio para fazer a live do culto no YouTube e no Facebook: câmeras e câmera PTZ, NDI, mesa de corte, áudio da mesa de som, cenas, letras com Holyrics e SPresenter, e plano B. Online, com certificado.",
      kicker: "Curso de OBS Studio para igrejas",
      keywords: [
        "curso de OBS Studio",
        "curso de OBS",
        "como configurar o OBS",
        "transmissão de culto",
        "culto ao vivo",
        "live de igreja",
        "live no YouTube",
        "transmissão ao vivo",
        "câmera PTZ para igreja",
        "câmera para igreja",
        "NDI",
        "OBS NDI",
        "mesa de corte",
        "OBS para igreja",
        "como transmitir o culto",
        "ministério de mídia",
      ],
    },
    // título em teste desde 05/11/2026, igual à promessa do reel (o anterior era "Sua live do culto, estável e bonita.";
    // subtítulo anterior: "Transmissão de cultos com OBS Studio, do zero ao avançado, para a realidade de igrejas pequenas e médias.")
    headline: "Monte e opere a live do culto no OBS, do zero ao avançado.",
    subheadline: "Câmeras, áudio, cenas, letras e controle PTZ, na realidade de igrejas pequenas e médias.",
    // vídeo de vendas 2 (anúncio do site), versão corrigida enviada pelo Jonas em 05/11/2026 (103 MB, 1080x1920, 61 s),
    // convertido para a web: 720x1280, 30 fps, H.264 + AAC, ~8 MB, em /public/videos/ (nome novo para não ficar o antigo no cache)
    videoUrl: "/videos/culto-ao-vivo-3.mp4",
    // sem autoplay (pedido do Jonas em 05/11/2026): o vídeo começa com som quando a pessoa toca no play
    // capa do player: quadro de 0:01 (a cabine com os monitores)
    videoPoster: "/images/formacoes/culto-video-capa-3.jpg",
    videoVertical: true,
    videoSize: { width: 720, height: 1280 },
    // pixel da UTMify (o mesmo da página do Redes), para rastrear as vendas dos anúncios
    utmifyPixelId: "6ad77e62256bb057ce2da149",
    ogImage: "/images/formacoes/culto-ao-vivo-og.jpg",
    exitPitch: "Você está a um passo de colocar o culto no ar sem susto.",
    // layout novo com textos curtos (pacote do Jonas de 01/12/2026), em teste em /formacoes/culto-ao-vivo-v2
    v2: {
      // R$ 84 (Black November + R$ 17); sem valor de parcela até conferir na Hotmart
      pricing: { price: 84, label: "Preço promocional" },
      subheadline: "Câmeras, áudio, cenas, letras e PTZ, na realidade de igrejas pequenas e médias.",
      compare: [
        { before: "A live trava no meio do culto", after: "Bitrate certo para a sua internet", anim: "spin" },
        { before: "Áudio ruim ou atrasado", after: "Som limpo e em sincronia", anim: "eq" },
        { before: "Cenas bagunçadas", after: "Cenas e letras no lugar", anim: "grid" },
        { before: "Tudo depende de uma pessoa", after: "Qualquer voluntário opera", anim: "people" },
      ],
      frameTexts: [
        "O equipamento de verdade, explicado na tela.",
        "Cenas e controle PTZ, passo a passo.",
        "Os tipos lado a lado, para escolher pelo orçamento.",
        "OBS, câmeras e som da live juntos.",
      ],
      proofTitles: {
        "Daniel F.": "Entendi o sistema da minha igreja.",
        "José A.": "Refiz todas as minhas cenas.",
        "AD TI": "Muito melhor que outros mais caros.",
      },
      bonusTitle: "O áudio da live no Reaper",
      offerItems: ["Certificado de conclusão", "Comunidade para tirar dúvidas", "Acesso vitalício, com as aulas novas"],
      faq: [
        { question: "Preciso de equipamento caro?", answer: "Não. O curso parte do PC, das câmeras e da mesa de som que a igreja já tem." },
        { question: "Serve para PC fraco?", answer: "Sim. Você aprende a ajustar encoder e bitrate ao que o seu PC e a sua internet aguentam." },
        { question: "Ensina câmera PTZ e NDI no OBS Studio?", answer: "Sim. Tem NDI e DistroAV no OBS e um módulo inteiro de controle PTZ." },
        { question: "Ensina a fazer live no YouTube e no Facebook?", answer: "Sim, inclusive nas duas plataformas ao mesmo tempo." },
        {
          question: "Funciona com a mesa de som da minha igreja?",
          answer: "Sim. Tem aula com mesa analógica, e o bônus de Reaper mostra como ligar a mesa no computador.",
        },
        { question: "Tem certificado? Por quanto tempo tenho acesso?", answer: "Certificado de conclusão e acesso vitalício, com as aulas novas." },
        { question: "E se eu não gostar?", answer: "Você tem 7 dias de garantia. É só pedir o reembolso dentro do prazo." },
      ],
    },
    heroNote: { icon: "monitorPlay", text: "Feito para PC simples, poucas câmeras, internet de operadora e equipe voluntária." },
    // promoção prorrogada até domingo 06/12/2026 à meia-noite (pedido do Jonas em 30/11/2026); sem o "até 30/11" no selo;
    // a contagem mostra o tempo até a meia-noite de cada dia; depois do prazo volta ao preço cheio
    promo: { label: "Preço Black November", endsAt: "2026-12-06T23:59:59-03:00" },
    cashLabel: "no Pix",
    ctaWithPrice: true,
    seals: true,
    stickyLabel: "Quero me inscrever",
    highlights: [
      {
        icon: "video",
        title: "Qual câmera comprar, para cada orçamento.",
        text: "Uma aula sobre os tipos de câmera e as escolhas que a gente recomenda para cada faixa de orçamento da igreja.",
      },
      {
        icon: "users",
        title: "Pensado para igreja pequena e média.",
        text: "Nada de estúdio de TV: tudo parte do PC, das câmeras e da internet que a sua igreja já tem.",
      },
      {
        icon: "monitorPlay",
        title: "Demonstrações reais na tela do OBS.",
        text: "Você vê cada configuração sendo feita, passo a passo, e repete no computador da igreja.",
      },
      {
        icon: "refresh",
        title: "Um curso que cresce com o tempo.",
        text: "As aulas são numeradas por módulo porque novas aulas vão entrar, incluídas no seu acesso.",
      },
    ],
    compare: [
      { icon: "wifi", illo: "buffer", before: "A live trava ou cai no meio do culto.", after: "Encoder, bitrate e resolução certos para a sua internet e o seu PC." },
      { icon: "sliders", illo: "sync", before: "O áudio chega ruim ou atrasado em relação à imagem.", after: "Um mix só para a live, níveis, filtros e sincronia acertados." },
      { icon: "grid", illo: "scenes", before: "Cenas bagunçadas e a letra entrando na hora errada.", after: "Um plano de cenas do culto, com letras e avisos no lugar." },
      { icon: "users", illo: "solo", before: "Tudo depende de \u201cum cara que entende\u201d.", after: "Uma operação de domingo com plano B, que qualquer voluntário consegue seguir." },
    ],
    value: {
      title: "Quanto vale um domingo sem a live cair?",
      text: "Uma transmissão que trava afasta quem assiste de casa. Uma que funciona leva o culto a quem não pôde ir.",
    },
    finalTitle: "O próximo culto pode ir ao ar sem susto.",
    inside: {
      title: "Veja como são as aulas.",
      topology: "",
      dhcp: { title: "", text: "" },
      terminal: { title: "", text: "" },
      // fotos reais das aulas, enviadas pelo Jonas em 29/10/2026 (recortadas em 16:9)
      frames: [
        {
          src: "/images/formacoes/culto-aula-gravacao.jpg",
          alt: "Aula do curso gravada na cabine de som da igreja, com o Jonas explicando o equipamento",
          width: 1195,
          height: 672,
          title: "Gravado na cabine da igreja",
          text: "O equipamento de verdade, explicado na tela.",
        },
        {
          src: "/images/formacoes/culto-aula-obs-ptz.jpg",
          alt: "Tela do OBS com o painel de controle da câmera PTZ e a pré-visualização da câmera",
          width: 1189,
          height: 669,
          title: "Na tela do OBS",
          text: "Cenas e controle PTZ configurados passo a passo.",
        },
        {
          src: "/images/formacoes/culto-aula-cameras.jpg",
          alt: "Jonas na mesa com câmera PTZ, câmera fotográfica, lentes e filmadora lado a lado",
          width: 825,
          height: 464,
          title: "Câmeras para igrejas",
          text: "Os tipos de câmera lado a lado, para escolher pelo orçamento.",
        },
        {
          src: "/images/formacoes/culto-aula-operacao.jpg",
          alt: "Operador na cabine de transmissão com o OBS, a mixagem da live e o controle das câmeras",
          width: 1600,
          height: 900,
          title: "A operação do culto",
          text: "OBS, câmeras e o som da live trabalhando juntos.",
        },
      ],
    },
    // aulas numeradas por módulo (o Jonas vai acrescentar aulas no futuro)
    modules: [
      // módulos 1 a 5: títulos iguais aos da área de membros (Hotmart), enviados pelo Jonas em 29/10/2026
      {
        title: "O sistema de transmissão + hardware do computador",
        icon: "monitorPlay",
        items: [
          "Como funciona a transmissão",
          "A importância do PC e o hardware mínimo",
          "Instalando o OBS Studio + boas práticas de atualizações",
          "Tour pela interface do OBS Studio em funcionamento",
        ],
      },
      {
        title: "Câmeras para igrejas",
        icon: "video",
        items: [
          "Os tipos de câmeras",
          "Por que a PTZ é a melhor câmera para igrejas?",
          "PTZ + NDI",
          "Outras categorias de câmeras",
          "Configurações da câmera: exposição, abertura, foco, FPS e resolução",
          // aulas práticas acrescentadas pelo Jonas em 03/11/2026
          "Configurando e testando: webcam USB",
          "Configurando e testando: DJI Action 4",
          "Configurando e testando: Sony ZV-E10",
        ],
      },
      {
        title: "Conexões, placas de captura, mesa de corte e NDI",
        icon: "plug",
        items: [
          "Introdução",
          "Conversores HDMI e SDI",
          "Placas de captura",
          "Vídeo pela rede: NDI, RTSP, SRT e Wi-Fi",
          "Configurando NDI e DistroAV no OBS Studio",
          "Mesa de corte",
        ],
      },
      {
        title: "Áudio na transmissão",
        icon: "sliders",
        tag: "Aulas práticas",
        items: [
          "Por que o áudio fica melhor na igreja do que na live?",
          "Áudio com mesa de som analógica",
          "Do Reaper para o OBS Studio (prática)",
          "Mixer do OBS Studio",
          "Filtros essenciais",
          "Sincronizando áudio e vídeo no OBS",
        ],
      },
      {
        title: "OBS Studio: do zero à live",
        icon: "grid",
        tag: "Aulas práticas",
        items: [
          "Configurações de vídeo, resolução e processo",
          "Cenas, fontes, câmeras NDI e HDMI + Modo Estúdio",
          "Adicionando mídias: cenas de pré e pós-culto + dica",
          "Adicionando fontes de áudio e explicações",
          "Adicionando imagens de logo, informações de ofertas etc.",
          "Câmera de tradução em Libras",
          "Letras e avisos com o Holyrics",
          "Letras e avisos com o SPresenter",
          "Organização e backup do OBS",
        ],
      },
      {
        title: "Controle PTZ",
        icon: "presentation",
        tag: "Aulas práticas",
        items: [
          // títulos da área de membros, enviados pelo Jonas em 03/11/2026
          "Como controlar a PTZ + plugin do Culto em Off",
          "Usando controle de videogame",
          "Controle PTZ físico",
          "Outra opção de plugin PTZ",
        ],
      },
      {
        title: "Encoder, bitrate e plataformas",
        icon: "wifi",
        tag: "Aulas práticas",
        items: [
          "Sua internet aguenta?",
          "Encoder: qual usar",
          "Bitrate, resolução e fps",
          "Transmitindo no YouTube",
          "Facebook e várias plataformas ao mesmo tempo",
          "Gravação local junto com a live",
        ],
      },
      {
        title: "Operação no domingo e plano B",
        icon: "clipboardCheck",
        tag: "Aulas práticas",
        items: [
          // títulos da área de membros, enviados pelo Jonas em 03/11/2026
          "Checklist pré-culto",
          "Operando durante o culto",
          "Quando algo dá errado",
          "Projeto de acordo com o tamanho da igreja",
        ],
      },
    ],
    // bônus (fora da contagem dos 8 módulos), enviado pelo Jonas em 03/11/2026
    extraModule: {
      title: "Utilizando o Reaper na mixagem do áudio da live",
      icon: "sliders",
      tag: "Bônus",
      note: "bônus",
      label: "bônus Reaper",
      items: [
        "Por que o áudio da live é ruim",
        "Conectando a mesa de som no PC do Reaper",
        "Mixagem básica no Reaper",
        "Enviando o sinal do Reaper para o OBS Studio",
      ],
    },
    forWho: [
      { icon: "video", text: "Quem cuida da transmissão, das câmeras, da projeção ou do som." },
      { icon: "users", text: "Líderes de mídia e pastores que cuidam da estrutura." },
    ],
    notForWho: ["Quem procura produção de vídeo profissional para TV."],
    showForWho: false,
    showTestimonials: false,
    // provas reais (enviadas pelo Jonas em 02/11/2026; só a ortografia corrigida, palavras do aluno; nota 5 confirmada pelo Jonas)
    proofs: [
      {
        title: "Consegui entender o sistema que uma empresa montou na minha igreja.",
        text: "Muito bom! Consegui entender o sistema que uma empresa montou na minha igreja e já implementei algumas melhorias.",
        name: "Daniel F.",
        rating: 5,
      },
      {
        title: "Refiz todas as minhas cenas no OBS Studio.",
        text: "Muito bom, refiz todas as minhas cenas no OBS Studio.",
        name: "José A.",
        rating: 5,
      },
      {
        title: "Muito melhor que outros mais caros.",
        text: "Curso muito completo. Muito melhor que outros mais caros que são gravados no improviso e na pressa.",
        name: "AD TI",
        rating: 5,
      },
    ],
    // faixa de números abaixo do topo: removida a pedido do Jonas (29/10/2026)
    showProof: false,
    // promessa + temas (prévia aprovada pelo Jonas antes de publicar)
    learn: {
      title: "Aprenda a transmitir o culto no OBS, do zero ao avançado.",
      items: [
        "Instalar e configurar o OBS Studio",
        "O PC certo para a transmissão",
        "Webcam, câmera de ação e Sony ZV-E10 na live",
        "Câmera PTZ com NDI",
        "Placas de captura e conversores HDMI/SDI",
        "Mesa de corte",
        "Som da mesa na live",
        "Filtros e sincronia de áudio",
        "Cenas, Modo Estúdio e vídeos de pré-culto",
        "Letras e avisos com Holyrics e SPresenter",
        "Câmera de Libras",
        "PTZ com joystick e controle de videogame",
        "Encoder, bitrate e a sua internet",
        "YouTube e Facebook ao mesmo tempo",
        "Checklist e plano B do domingo",
      ],
      bonus: "Bônus: o áudio da live no Reaper",
    },
    // faixa de confiança (pedido do Jonas em 17/11/2026; nota informada por ele)
    trust: { rating: "4.9" },
    // seção "Você se reconhece?": removida a pedido do Jonas (29/10/2026)
    showCompare: false,
    faq: [
      {
        question: "Para quem é o curso?",
        answer: "Para quem cuida da transmissão, das câmeras, da projeção ou do som da igreja, voluntário ou contratado, e para líderes de mídia, pastores e o técnico que faz tudo sozinho. Não precisa ser profissional de vídeo nem de TI.",
      },
      {
        question: "Preciso de equipamento caro?",
        answer: "Não. O curso parte do que a igreja já tem: um PC com OBS, as câmeras que vocês usam hoje e a mesa de som. A câmera PTZ com NDI aparece como recomendação para quando a igreja for investir.",
      },
      {
        question: "Serve para PC fraco?",
        answer: "Sim. O módulo 1 mostra o que importa no PC da transmissão, e o módulo 7 trata de encoder, bitrate e plataformas, para a live caber no que o seu PC e a sua internet aguentam.",
      },
      {
        question: "Serve para Mac?",
        answer: "O OBS Studio funciona no Windows e no Mac, e a lógica do curso vale para os dois.",
      },
      {
        question: "O curso ensina a fazer live no YouTube e no Facebook?",
        answer: "Sim. O módulo 7 tem as aulas \"Transmitindo no YouTube\" e \"Facebook e várias plataformas ao mesmo tempo\", além de encoder, bitrate, resolução e gravação local junto com a live.",
      },
      {
        question: "Ensina câmera PTZ e NDI no OBS Studio?",
        answer: "Sim. O módulo 2 mostra por que a PTZ é a melhor câmera para igrejas e como ela funciona com NDI, o módulo 3 configura o NDI e o DistroAV no OBS Studio, e o módulo 6 é todo de controle PTZ, com o plugin do Culto em Off, controle de videogame e controle físico.",
      },
      {
        question: "Quais câmeras aparecem no curso?",
        answer: "Os tipos de câmera para igreja e as configurações de exposição, foco, FPS e resolução, com aulas práticas configurando e testando uma webcam USB, a DJI Action 4 e a Sony ZV-E10 no OBS, além da câmera PTZ.",
      },
      {
        question: "Tem aula de mesa de corte e placa de captura?",
        answer: "Sim. O módulo 3 tem aulas de conversores HDMI e SDI, placas de captura, vídeo pela rede e mesa de corte.",
      },
      {
        question: "Funciona com a mesa de som da minha igreja?",
        answer: "O módulo 4 explica por que o áudio fica melhor na igreja do que na live e tem aula com mesa de som analógica, mixer e filtros do OBS e sincronia de áudio e vídeo. O bônus de Reaper mostra como ligar a mesa de som no computador e levar o áudio para o OBS, uma lógica que vale também para mesas de som digitais com USB.",
      },
      {
        question: "Quanto tempo de acesso eu tenho?",
        answer: "Acesso vitalício, com as aulas novas que forem acrescentadas.",
      },
      {
        question: "Tem certificado?",
        answer: "Sim. Ao concluir o curso, você recebe o certificado de conclusão.",
      },
      {
        question: "Como recebo o acesso?",
        answer: "Pela Hotmart: depois da confirmação do pagamento, você recebe o acesso no seu e-mail.",
      },
      {
        question: "E se eu tiver dúvidas?",
        answer: "Na área de membros tem uma comunidade para tirar dúvidas.",
      },
      {
        question: "Para quem o curso não é?",
        answer: "Para quem procura produção de vídeo profissional para TV. O foco é a live do culto na igreja pequena e média.",
      },
    ],
  },

};

export const hasSalesPage = (courseId: string) => Boolean(SALES_PAGES[courseId]);
