/**
 * Catálogo de formações da Escola Culto em Off.
 *
 * - `price`: só a formação de Redes tem preço. As demais ficam com 0 (sem preço) até o lançamento:
 *   o site não mostra valor nenhum para elas.
 * - `format`: cargas horárias provisórias. TODO: confirmar as finais.
 * - `status`: "lancamento-em-breve" enquanto as formações não abrem.
 * - `href`: link de inscrição/lista de espera. Vazio = botão oculto.
 */

/**
 * Botão "Mais formações" ao final da seção.
 * TODO: apontar para a página/plataforma com o catálogo completo quando existir.
 */
export const MORE_COURSES_URL = "/formacoes";

export type CourseStatus = "disponivel" | "inscricoes-abertas" | "lancamento-em-breve" | "em-preparacao";

export const COURSE_STATUS_LABEL: Record<CourseStatus, string> = {
  disponivel: "Disponível",
  "inscricoes-abertas": "Inscrições abertas",
  "lancamento-em-breve": "Lançamento em breve",
  "em-preparacao": "Em preparação",
};

export type CourseFormat = {
  /** ex.: "Online" */
  mode: string;
  /** carga horária em horas; 0 = ainda não definida (o site não mostra a duração) */
  hours: number;
  /** ex.: "Acesso por 1 ano" */
  access: string;
};

/** Formata preço em reais: 49.9 → "R$ 49,90" */
export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");

/** Parcelamento: { count: 8, value: 10.03 } → "8x de R$ 10,03" */
export const formatInstallments = (i: { count: number; value: number }) => `${i.count}x de ${formatPrice(i.value)}`;

export type CourseRevScope = "title" | "price" | "href" | "testimonials" | "hours" | "topics" | "includes" | "question" | "tagline";

export type CourseDiagram = "network" | "analog" | "live" | "companion" | "dmx";

export type Course = {
  id: string;
  title: string;
  /** frase-mensagem da formação */
  tagline: string;
  summary: string;
  /** pergunta que a formação ajuda a responder (opcional) */
  question?: string;
  topicsTitle: string;
  topics: string[];
  /** onde o conteúdo é aplicado (opcional) */
  appliedTo?: string[];
  diagram: CourseDiagram;
  status?: CourseStatus;
  /** preço em reais (o que a pessoa paga hoje). 0 = sem preço definido: o site não mostra valor */
  price: number;
  /** preço cheio, exibido riscado quando há promoção ("de R$ 138,80 por R$ 59,00") */
  priceFrom?: number;
  /** parcelamento no cartão, como configurado no checkout (ex.: 8x de R$ 10,03) */
  installments?: { count: number; value: number };
  format: CourseFormat;
  href?: string;
  featured?: boolean;
  /** imagem enviada pelo admin (substitui o diagrama) */
  image?: { url: string; alt: string };
  /** id do professor (src/config/instructors.ts) */
  instructor?: string;
  /** o que vem junto, ex.: apostila para imprimir */
  includes?: string[];
  /** não aparece na home (continua em /formacoes) */
  hideOnHome?: boolean;
  /**
   * Depoimentos de alunos, cadastrados no painel (Conteúdo → Formações). Só depoimentos reais:
   * enquanto a lista estiver vazia, a página de venda não mostra a seção.
   */
  testimonials?: { title?: string; text: string; name: string; role?: string }[];
  /**
   * Versão do conteúdo no código. Ao rodar `npm run seed`, a formação já existente no banco só é
   * atualizada quando este número é maior que o gravado lá (assim as edições do admin não são perdidas).
   */
  rev?: number;
  /**
   * O que a mudança de `rev` altera no banco. "price" = só preço, parcelas e status; "href" = só o link de compra;
   * "testimonials" = só os depoimentos; "hours" = só a carga horária;
   * "topics" = só o resumo, o título da lista de módulos, os módulos e as tecnologias aplicadas. Pode ser uma lista. Textos e demais campos editados no admin ficam como estão.
   * Sem este campo, atualiza tudo.
   */
  revScope?: CourseRevScope | CourseRevScope[];
};

/**
 * Formações fora das listas do site (home, /formacoes, ofertas, sitemap): só abrem pelo link direto da página de venda.
 * Para liberar, é só tirar o id daqui.
 */
export const UNLISTED_COURSE_IDS: string[] = ["bitfocus-companion", "audio-para-live"];
/**
 * Formações que aparecem só no catálogo de /formacoes (como "em breve"), fora da home, ofertas, sitemap e dados para o Google.
 * Mixagem de Live com Reaper: pedido do Jonas em 01/12/2026.
 */
export const CATALOG_ONLY_COURSE_IDS: string[] = ["mixagem-de-live-com-reaper"];
export const isListed = (course: Pick<Course, "id">) => !UNLISTED_COURSE_IDS.includes(course.id) && !CATALOG_ONLY_COURSE_IDS.includes(course.id);
export const isInCatalog = (course: Pick<Course, "id">) => isListed(course) || CATALOG_ONLY_COURSE_IDS.includes(course.id);

/** A formação tem preço para mostrar? (0 ou vazio = sem preço, como nas que ainda vão lançar) */
/** subtítulo mostrado junto do nome da formação (o nome antigo, quando ela foi renomeada) */
export const COURSE_SUBTITLE: Record<string, string> = {
  "culto-ao-vivo-com-excelencia": "Culto ao Vivo com Excelência",
};

export const hasPrice = (course: Pick<Course, "price">) => course.price > 0;

const ONLINE_1_ANO = (hours: number): CourseFormat => ({ mode: "Online", hours, access: "Acesso por 1 ano" });

export const COURSES: Course[] = [
  {
    id: "redes-para-igrejas",
    title: "Redes para Igrejas",
    tagline: "Entenda a infraestrutura por trás das tecnologias que você já usa.",
    summary:
      "Para quem trabalha com áudio, vídeo, transmissão, câmeras, automação ou iluminação. Não é um curso para formar administradores de rede: é para você entender o que acontece entre um equipamento e outro. São 44 videoaulas gravadas em 10 módulos, do primeiro conceito ao planejamento da rede da igreja, com roteadores na prática e projeto final com OBS, NDI e PTZ. Certificado de 6 horas.",
    question: "Por que dois equipamentos ligados no mesmo switch não conseguem conversar?",
    topicsTitle: "10 módulos · 44 aulas",
    // Módulos conforme os roteiros das aulas (01/10/2026). VLAN e QoS em profundidade ficam para o Curso 2.
    topics: [
      "Entendendo redes",
      "IP na prática: IP, DHCP, máscara, gateway e DNS",
      "Comandos essenciais",
      "Equipamentos, cabos e PoE",
      "Wi-Fi na igreja",
      "NDI e câmeras PTZ",
      "Introdução às automações: OBS Studio e Bitfocus Companion",
      "Roteadores na prática: Vivo, Claro e TP-Link",
      "Planejar a rede da igreja + introdução ao Dante",
      "Prática: OBS, NDI e PTZ (projeto final)",
    ],
    appliedTo: ["NDI", "Câmeras PTZ", "PoE", "Wi-Fi", "Iriun Webcam", "OBS", "Bitfocus Companion", "Dante", "Streaming"],
    // rev 10: grava no banco só o resumo e os módulos (escopo "topics"), atualizados pelos roteiros das aulas;
    // os escopos anteriores ficam na lista porque já foram aplicados e não mudam nada de novo
    // (depoimentos só entram se o painel não tiver nenhum). O resto do painel fica como está.
    // rev 12: módulos novos (10 módulos, 54 aulas) + "inclui" com a comunidade
    // rev 13: relação final de aulas (10 módulos, 44 vídeos) + certificado de 6 h no "inclui"
    // rev 14: só o link de compra (pedido do Jonas em 01/11/2026); o resto do painel fica como está
    // rev 15: preço R$ 53, sem parcelamento até conferir o valor (o escopo "price" também regrava o status, que não mudou)
    // rev 16: R$ 70, preço promocional depois da Black November (página nova virou a oficial em 01/12/2026)
    // rev 17: R$ 67 (preço conferido pelo Jonas na Hotmart em 02/12/2026)
    // rev 18: Oferta de Natal, R$ 53 (14/12/2026)
    rev: 18,
    revScope: "price",
    // Depoimentos de alunos reais, com uso do nome autorizado (confirmado pelo Jonas em 07/10/2026; texto como ele mandou).
    // Depois de publicados, quem manda é o painel.
    testimonials: [
      {
        title: "Finalmente entendi rede na prática.",
        text: "Eu já trabalhava com transmissão na igreja, mas quando aparecia algum problema de conexão eu ficava perdido. O curso conseguiu explicar redes de uma forma simples e totalmente voltada para a minha realidade.",
        name: "Rafael Martins",
        role: "Voluntário",
      },
      {
        title: "O conteúdo faz muito mais sentido quando aplicado à igreja.",
        text: "Já tinha assistido aulas de redes antes, mas eram muito focadas em TI. Aqui consegui entender com tranqulidade kkkk",
        name: "Lucas Ferreira",
        role: "Voluntário",
      },
      {
        title: "Consegui resolver problemas que pareciam complicados.",
        text: "Vou colocar companion pra automatizar tarefas e o curso me ajudou a destravar minha mente e aplicar as ideias, pq não conhecia nada de roteador.",
        name: "André O",
        role: "Técnico de Áudio",
      },
    ],
    diagram: "network",
    // Os valores precisam ser iguais aos do checkout da Hotmart.
    // R$ 53 desde 02/11/2026 (antes R$ 59). O parcelamento antigo (8x de R$ 8,58) era do preço de R$ 59:
    // fica fora do site até o Jonas conferir o novo valor da parcela no checkout da Hotmart.
    // Oferta de Natal: R$ 53 desde 14/12/2026 (antes R$ 67)
    price: 53,
    priceFrom: 138.8,
    instructor: "jonas-silva",
    includes: [
      "Apostila de comandos e dicas rápidas para imprimir e consultar depois",
      "Comunidade para dúvidas, troca com outras igrejas e aviso de novas aulas",
      "Certificado de 6 horas, que vale como horas complementares para estudantes de TI",
    ],
    // carga horária ainda não definida (será menor que as 8 h previstas): 0 = o site não mostra a duração
    format: { mode: "Online", hours: 0, access: "Acesso vitalício" },
    status: "inscricoes-abertas",
    featured: true,
    // página de pagamento da Hotmart (todos os botões de compra usam este link)
    href: "https://pay.hotmart.com/W107866343I?checkoutMode=10",
  },
  {
    id: "audio-mesa-analogica",
    title: "Fundamentos de Mixagem",
    tagline: "Os fundamentos continuam os mesmos.",
    summary:
      "Os fundamentos que valem para qualquer mesa, explicados numa mesa analógica, onde tudo fica à vista. Entenda o caminho do sinal e o que cada botão faz com ele.",
    topicsTitle: "Conteúdo",
    topics: [
      "Sinal e fluxo de sinal",
      "Ganho e estrutura de ganho",
      "Equalização",
      "Auxiliares e retorno",
      "Grupos",
      "Conexões",
      "PFL / Solo",
      "Prevenção de microfonia",
    ],
    diagram: "analog",
    // sem preço até o lançamento (0 = o site não mostra preço)
    price: 0,
    rev: 1,
    revScope: "price",
    instructor: "chico-ferreira",
    format: ONLINE_1_ANO(6),
    status: "lancamento-em-breve",
    href: "",
  },
  {
    id: "audio-para-live",
    title: "Áudio para Live",
    tagline: "Quem assiste de casa também precisa ouvir bem.",
    summary:
      "O áudio da transmissão não é o mesmo da igreja. Entenda como levar o som da mesa até o PC da live com qualidade e sem improviso.",
    topicsTitle: "Conteúdo previsto",
    // TODO: revisar a lista de tópicos da formação Áudio para Live.
    topics: [
      "Por que o áudio da live é diferente do áudio da sala",
      "Mix dedicado para a transmissão",
      "Da mesa ao computador: P2, interface de áudio e rede",
      "Níveis e ganho para streaming",
      "Áudio no OBS",
      "Sincronismo entre áudio e vídeo",
      "Monitoramento da transmissão",
    ],
    diagram: "live",
    // sem preço até o lançamento (0 = o site não mostra preço)
    price: 0,
    rev: 1,
    revScope: "price",
    format: ONLINE_1_ANO(5),
    status: "lancamento-em-breve",
    hideOnHome: true,
    href: "",
  },
  {
    id: "bitfocus-companion",
    title: "Bitfocus Companion",
    tagline: "Um botão. O culto inteiro.",
    summary:
      "OBS, câmeras PTZ, mesa de som, Holyrics, iluminação e tomadas comandados por um Stream Deck, celular ou tablet. São 41 aulas em 8 módulos, do primeiro botão ao painel do culto completo.",
    topicsTitle: "8 módulos · 41 aulas",
    topics: [
      "Começando",
      "Botões",
      "Conectando as aplicações",
      "Variáveis e automação",
      "Painéis",
      "Operação remota",
      "Projeto: o culto completo",
      "Confiabilidade",
    ],
    appliedTo: ["OBS", "Holyrics", "SPresenter", "Mesas de som digitais", "Câmeras PTZ", "grandMA2", "Stream Deck", "Tomadas inteligentes"],
    diagram: "companion",
    // Preço de lançamento (13/10/2026): R$ 88,90, depois R$ 146,90. Parcelamento: até 8x (valor da parcela vem da Hotmart).
    price: 88.9,
    priceFrom: 146.9,
    // rev 4: grava no banco preço, módulos/aplicações, carga horária e o que está incluso (o resto do painel fica como está)
    rev: 4,
    revScope: ["price", "topics", "hours", "includes"],
    instructor: "jonas-silva",
    includes: ["Comunidade para dúvidas e troca de projetos de Companion", "Novas aulas e atualizações incluídas no seu acesso"],
    // carga horária: 0 = o site não mostra horas fechadas; a página mostra os minutos de cada módulo
    format: ONLINE_1_ANO(0),
    status: "lancamento-em-breve",
    // link de compra da Hotmart: ainda não existe (os botões levam ao direct até ele chegar)
    href: "",
  },
  {
    id: "culto-ao-vivo-com-excelencia",
    // nome novo desde 01/12/2026 (pedido do Jonas): "OBS Studio para Igrejas", com o antigo como subtítulo (COURSE_SUBTITLE);
    // id e endereço continuam culto-ao-vivo-com-excelencia (anúncios, links e SEO)
    title: "OBS Studio para Igrejas",
    // SEO (09/11/2026): o card diz o que o curso é, com o termo buscado "curso de OBS Studio para igrejas"
    tagline: "Curso de OBS Studio para igrejas: a live do culto do zero ao avançado.",
    summary:
      "Transmita cultos com OBS Studio na realidade de igrejas pequenas e médias: PC simples, poucas câmeras, internet de operadora e equipe voluntária. São 47 aulas em 8 módulos, das câmeras e conexões ao áudio da live, cenas, controle PTZ e operação no domingo, com demonstrações reais na tela do OBS, e um bônus de mixagem do áudio da live no Reaper.",
    question: "Por que a live trava, se a internet da igreja é boa?",
    topicsTitle: "8 módulos · 47 aulas + bônus Reaper",
    topics: [
      "O sistema de transmissão + hardware do computador",
      "Câmeras para igrejas",
      "Conexões, placas de captura, mesa de corte e NDI",
      "Áudio na transmissão",
      "OBS Studio: do zero à live",
      "Controle PTZ",
      "Encoder, bitrate e plataformas",
      "Operação no domingo e plano B",
      "Bônus: o áudio da live no Reaper",
    ],
    appliedTo: ["OBS Studio", "NDI", "Câmeras PTZ", "Placas de captura", "Holyrics", "SPresenter", "Reaper", "YouTube", "Facebook"],
    diagram: "live",
    // R$ 84 desde 01/12/2026 (Black November: R$ 67); preço padrão R$ 117.
    // Sem valor de parcela até o Jonas conferir o de R$ 84 na Hotmart (era 12x de R$ 6,93 para R$ 67).
    // Oferta de Natal: R$ 67 desde 14/12/2026 (antes R$ 84)
    price: 67,
    priceFrom: 117,
    // rev 1: grava no banco preço, módulos/aplicações e o que está incluso
    // rev 2: preço da Black November, inscrições abertas e link de compra da Hotmart
    // rev 3: link de compra trocado (pedido do Jonas em 29/10/2026)
    // rev 4: pergunta do card
    // rev 5: módulos com os títulos da área de membros (43 aulas)
    // rev 6: aulas dos módulos 6 a 8 (47 aulas)
    // rev 7: parcelamento (12x de R$ 7,96); o escopo "price" também regrava preço e status, que não mudaram
    // rev 8: preço R$ 67 (12x de R$ 6,93)
    // rev 9: aulas dos módulos 6 e 8 + módulo extra do Reaper (44 aulas + extra); só módulos/resumo
    // rev 10: 3 aulas práticas no módulo 2 (webcam, DJI Action 4, Sony ZV-E10): 47 aulas + extra
    // rev 11: "47 aulas + bônus Reaper"
    // rev 12: subtítulo do card com "Curso de OBS Studio para igrejas" (só o subtítulo)
    // rev 13: nome novo "OBS Studio para Igrejas" (só o nome)
    // rev 14: nome novo + preço R$ 84 sem parcelas (página nova virou a oficial em 01/12/2026)
    // rev 15: link da oferta de R$ 84 na Hotmart (enviado pelo Jonas em 02/12/2026), com nome e preço
    // rev 16: Oferta de Natal, R$ 67 (14/12/2026)
    rev: 16,
    revScope: ["title", "price", "href"],
    instructor: "jonas-silva",
    includes: [
      "Certificado de conclusão",
      "Área de membros com comunidade para tirar dúvidas",
      "Novas aulas acrescentadas ao curso, incluídas no seu acesso",
    ],
    format: { mode: "Online", hours: 0, access: "Acesso vitalício" },
    status: "inscricoes-abertas",
    // página de pagamento da Hotmart (enviada pelo Jonas em 29/10/2026)
    // oferta de R$ 84 (enviada pelo Jonas em 02/12/2026)
    href: "https://pay.hotmart.com/O108087815U?off=7qj1wvh4&checkoutMode=10",
  },
  {
    id: "iluminacao-dmx-grandma2",
    title: "Iluminação e DMX com grandMA2",
    tagline: "Do canal ao universo, operando na grandMA2.",
    summary:
      "Uma formação futura focada na console grandMA2: entenda como a luz é controlada (canais, endereços, universos e aparelhos) e como tudo isso se organiza na operação da MA2.",
    topicsTitle: "Conteúdo previsto",
    // TODO: revisar os tópicos específicos de grandMA2.
    topics: [
      "O que é DMX e DMX512",
      "Canais e endereçamento",
      "Universos",
      "Fixtures, PAR LED e moving head",
      "Dimmer e cores",
      "Pan e tilt",
      "Patch de fixtures na grandMA2",
      "Grupos, presets e cues na grandMA2",
      "Art-Net e sACN",
      "Conceitos de operação",
    ],
    diagram: "dmx",
    // sem preço até o lançamento (0 = o site não mostra preço)
    price: 0,
    rev: 1,
    revScope: "price",
    instructor: "cesar-augusto",
    format: ONLINE_1_ANO(10),
    status: "lancamento-em-breve",
    href: "",
  },
  {
    // curso do André Marcelo (página enviada pelo Jonas em 01/12/2026). Em /formacoes aparece como "em breve",
    // sem link, sem preço e sem professor (pedido do Jonas); a página de venda fica no ar só pelo link.
    // A grade de 9 módulos é proposta: confirmar com o André.
    id: "mixagem-de-live-com-reaper",
    title: "Mixagem de Live de Igreja com Reaper",
    tagline: "O som da live tão bom quanto o do culto presencial.",
    summary:
      "Mixagem do áudio da transmissão no Reaper, do cabo que sai da mesa de som até o som que chega no YouTube. Com a mesa que a igreja já tem.",
    question: "Por que o som está ótimo no templo e ruim na live?",
    topicsTitle: "9 módulos",
    topics: [
      "Por que o som da live é ruim",
      "Da mesa de som ao computador",
      "Reaper do zero",
      "Equalização",
      "Compressão, gate e limiter",
      "Ambiência e a igreja cantando",
      "Master e volume da live",
      "Do Reaper para o OBS",
      "Operação no domingo",
    ],
    appliedTo: ["Reaper", "OBS Studio", "Mesas de som digitais", "Mesa analógica + interface", "YouTube"],
    diagram: "live",
    // sem preço até o lançamento (0 = o site não mostra preço)
    price: 0,
    rev: 1,
    format: { mode: "Online", hours: 0, access: "" },
    status: "lancamento-em-breve",
    hideOnHome: true,
    href: "",
  },
];

/**
 * Combo: o checkout do curso principal já oferece o outro curso como order bump (marcado; a pessoa pode desmarcar).
 * Preço do order bump conferido nas vendas da Hotmart (R$ 19,00 em 30/10 a 01/11/2026). Se mudar na Hotmart, mude aqui.
 * Para tirar o combo do site, deixe COMBO = null.
 */
export const COMBO: { main: string; bump: string; bumpPrice: number } | null = {
  main: "culto-ao-vivo-com-excelencia",
  bump: "redes-para-igrejas",
  bumpPrice: 19,
};
