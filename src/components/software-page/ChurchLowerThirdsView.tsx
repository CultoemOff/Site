import type { ReactNode } from "react";
import { SOFTWARE } from "@/config/software";
import type { DownloadLeadInput, DownloadLeadResult, RegisterDownload } from "@/lib/leads";
import DownloadModal from "./DownloadModal";
import LangSwitch from "./LangSwitch";
import LoopVideo from "./LoopVideo";
import type { Lang } from "./i18n";
import "@/components/sections/software/software.css";
import "./software-page.css";

const CLT = SOFTWARE.find((s) => s.id === "church-lower-thirds")!;

/** endereço do painel (dock) para colar no OBS */
export const CLT_DOCK_URL = "http://127.0.0.1:8795/dock";
/** vídeo tutorial (enviado pelo Jonas em 04/12/2026), mostrado na tela de download */
export const CLT_TUTORIAL_URL = "https://youtu.be/_jLnDHRpEuo";
export const CLT_VERSION = "1.0.0";
const FILE = { windows: "Church-Lower-Thirds-Setup-1.0.0.exe", mac: "Church-Lower-Thirds-macOS-1.0.0.pkg" } as const;
const MEDIA = "/images/softwares/church-lower-thirds";

type ClipText = { label: string; caption: string };
type Text = {
  badge: string;
  tagline: string;
  desc: string;
  seeScreen: string;
  watchTutorial: string;
  opensYouTube: string;
  fine: string;
  clips: { elementos: ClipText; painel: ClipText; controle: ClipText; temas: ClipText };
  elements: { kicker: string; title: string; lead: string; items: [string, string][] };
  panel: { kicker: string; title: string; lead: string; items: [string, string][] };
  control: { kicker: string; title: string; lead: string; items: [string, string][] };
  themes: { kicker: string; title: string; lead: string; items: [string, string][] };
  install: { kicker: string; title: string; steps: [string, ReactNode][]; caption: string; more: [string, string][] };
  how: {
    kicker: string;
    title: string;
    diagramLabel: string;
    nodes: { obs: [string, string, string]; browser: [string, string, string]; app: [string, string, string]; out: [string, string, string] };
    arrows: [string, string];
    points: ReactNode[];
    note: string;
  };
  final: { kicker: string; title: string; lead: string; first: string; watch: string; credits: string };
  steps: (platform: "windows" | "mac") => { install: ReactNode; extra: ReactNode; panel: ReactNode };
};

const T: Record<Lang, Text> = {
  pt: {
    badge: "Software gratuito · Versão",
    tagline: "Lower thirds para igrejas, direto no OBS Studio.",
    desc: "Coloque nomes, ofertas, avisos e redes sociais na transmissão do culto, com modelos prontos e controle dentro do próprio OBS. Criado pelo Culto em Off para equipes de transmissão de igrejas.",
    seeScreen: "Ver o que vai para a tela",
    watchTutorial: "Assistir ao tutorial",
    opensYouTube: " (abre o YouTube em nova aba)",
    fine: "Windows 10 e 11 · macOS · OBS Studio · Gratuito",
    clips: {
      elementos: {
        label: "Elementos do Church Lower Thirds entrando na tela durante uma transmissão: selo, barra de avisos, cartão de dízimos e ofertas, nome e agenda",
        caption: "Numa transmissão real: o selo, os avisos, as ofertas, o nome e a agenda entram por cima da câmera, cada um com a sua animação.",
      },
      painel: {
        label: "Painel do Church Lower Thirds ao lado da saída no OBS: um clique no nome e nas chaves faz cada elemento entrar e sair da tela",
        caption: "À esquerda, o painel; à direita, o que vai ao ar. Cada clique aparece na hora.",
      },
      controle: {
        label: "Controle do Church Lower Thirds: troca de modelo com prévia ao vivo e um elemento sendo arrastado em Posições na tela",
        caption: "No controle: a troca de modelo com prévia ao vivo e o nome arrastado para outro lugar da tela.",
      },
      temas: {
        label: "A mesma transmissão trocando de tema: todos os elementos mudam de formato, cor e fonte ao mesmo tempo",
        caption: "A mesma transmissão em três temas: a troca vale para todos os elementos de uma vez.",
      },
    },
    elements: {
      kicker: "O que vai para a tela",
      title: "Nove elementos, um tema só.",
      lead: "Cada elemento liga e desliga sozinho, e todos seguem o mesmo tema.",
      items: [
        ["Nomes", "Nome e legenda do pregador, cantor ou convidado, digitados na hora ou salvos numa lista"],
        ["Ofertas e dízimos", "Cartão com QR Code de PIX, de link ou com os dados bancários; várias ofertas salvas"],
        ["Selo superior", "Logo, nome da igreja, “ao vivo”, hora, data e recados, num canto da tela"],
        ["Barra inferior", "Avisos em texto rolando"],
        ["Agenda", "Dias e horários dos cultos, um dia por vez"],
        ["Redes sociais", "“Siga-nos” com o @ de cada rede, uma por vez ou em sequência"],
        ["Comentários", "Um comentário digitado na hora, com o nome de quem escreveu"],
        ["Contagem regressiva", "O tempo que falta para o culto começar"],
        ["Logo", "O logo da igreja fixo num canto"],
      ],
    },
    panel: {
      kicker: "O painel dentro do OBS",
      title: "Durante o culto, um clique por elemento.",
      lead: "O operador só usa o painel, sem sair do OBS.",
      items: [
        ["Uma aba por elemento", "O ponto vermelho na aba mostra o que está no ar."],
        ["Chave liga/desliga", "Cinza é fora do ar; vermelha é no ar. O elemento entra e sai com a animação do modelo."],
        ["Lista pronta", "Um clique num nome salvo coloca esse nome na tela. Também dá para digitar um nome na hora."],
        ["Tempo na tela", "Um tempo global tira cada elemento sozinho, e o alfinete fixa o que deve ficar."],
        ["Roteiro do culto", "Põe em ordem o que vai ao ar e avança com um clique em “Próximo”."],
        ["Perfil", "Troca tudo de uma vez, por exemplo do culto de domingo para o encontro de mulheres."],
      ],
    },
    control: {
      kicker: "O controle",
      title: "Aparência e conteúdo, com prévia ao vivo.",
      lead: "O controle abre no navegador e mostra, numa prévia ao vivo, tudo o que se muda.",
      items: [
        ["Tema global", "Um modelo, um conjunto de cores e uma fonte valem para todos os elementos. Cada elemento pode ter aparência própria."],
        ["Posições na tela", "Arraste cada elemento para o lugar e puxe o canto para mudar o tamanho, no layout horizontal ou no vertical."],
        ["Conteúdo", "Nomes, ofertas, avisos, agenda e redes ficam salvos e prontos para o painel."],
        ["Modo simples ou avançado", "O simples mostra só o essencial; o avançado abre todos os ajustes."],
        ["Backup", "Todas as configurações num arquivo, para guardar ou levar a outro computador."],
      ],
    },
    themes: {
      kicker: "Modelos e temas",
      title: "25 modelos prontos, 30 conjuntos de cores.",
      lead: "Trocar de modelo muda o formato, a fonte e a animação de todos os elementos de uma vez, e as cores que a igreja escolheu continuam.",
      items: [
        ["Modelos temáticos", "Para jovens, kids, mulheres, casais, coral, banda, Natal e Páscoa."],
        ["Vidro líquido", "O efeito de vidro aplicado a qualquer modelo."],
        ["Modelos próprios", "O programa entrega um prompt para qualquer IA escrever a aparência de um modelo novo."],
        ["19 fontes e 11 animações", "Fontes incluídas, além das instaladas no computador, e animações de entrada e saída."],
      ],
    },
    install: {
      kicker: "Instalação",
      title: "Instale em três passos.",
      steps: [
        [
          "Instale",
          "Baixe o instalador do seu sistema e execute. No Windows, se aparecer o SmartScreen: Mais informações › Executar assim mesmo. No Mac, se ele não deixar abrir: Ajustes do Sistema › Privacidade e Segurança › Abrir Mesmo Assim.",
        ],
        ["Siga o assistente", "Na primeira vez, um assistente ilustrado explica cada passo e deixa tudo pronto. Quem já conhece pode pular."],
        [
          "Ligue ao OBS",
          <>
            Em OBS e atalhos, o programa cria as fontes de navegador com um clique. O painel entra em Painéis › Painéis personalizáveis com URL, com o
            endereço <code>{CLT_DOCK_URL}</code>.
          </>,
        ],
      ],
      caption: "Outros recursos do Church Lower Thirds",
      more: [
        ["Perfis", "Guardam conjuntos separados (nome da igreja, logo, aparência, nomes, ofertas e textos) para cada culto ou evento"],
        ["Lista de nomes", "Entra colada ou por arquivo CSV, com busca no painel"],
        ["Layout vertical", "Fontes próprias em 1080 × 1920 para transmissões na vertical"],
        ["Stream Deck e Companion", "Endereços HTTP para mostrar e esconder os elementos, sem plugin"],
        ["Compartilhamento", "Modelos próprios e perfis viajam em arquivo de uma igreja a outra"],
        ["Atualização", "O painel avisa quando há versão nova e atualiza com um clique"],
        ["Idiomas", "Português (Brasil e Portugal), inglês, espanhol, italiano e alemão"],
      ],
    },
    how: {
      kicker: "Como funciona",
      title: "Tudo roda no computador da transmissão.",
      diagramLabel: "O painel no OBS e o controle no navegador mandam pedidos ao programa, que atualiza os gráficos no OBS",
      nodes: {
        obs: ["No OBS", "Painel", "Liga e desliga cada elemento durante o culto"],
        browser: ["No navegador", "Controle", "Aparência e conteúdo, com prévia ao vivo"],
        app: ["Em segundo plano", "Programa", "Guarda as configurações e sabe o que está no ar"],
        out: ["Fontes de navegador", "Gráficos no OBS", "Fundo transparente, por cima da câmera"],
      },
      arrows: ["pedidos", "atualiza"],
      points: [
        <>
          <b>O programa</b> fica em segundo plano e inicia com o computador. Ele guarda as configurações e sabe o que deve estar no ar.
        </>,
        <>
          <b>Os gráficos</b> entram no OBS como fontes de navegador com fundo transparente. Há uma fonte com todos os elementos e uma para cada
          elemento, para quem prefere separar por cena.
        </>,
        <>
          <b>O painel</b> é um dock dentro do OBS. É ali que o operador liga e desliga cada elemento durante o culto.
        </>,
        <>
          <b>O controle</b> abre no navegador, com prévia ao vivo. É onde se preparam a aparência e o conteúdo antes do culto.
        </>,
      ],
      note: "O painel e o controle só mandam pedidos; quem atualiza os gráficos é o programa. Por isso o que se muda aparece na hora, sem recarregar as fontes no OBS.",
    },
    final: {
      kicker: "Download gratuito",
      title: `Baixe o ${CLT.name}.`,
      lead: "Gratuito. Funciona com o OBS Studio no Windows 10 e 11 e no macOS, em português, inglês, espanhol, italiano e alemão. Você se cadastra em 10 segundos e o download é liberado na hora.",
      first: "Primeira vez?",
      watch: "Assista ao vídeo tutorial",
      credits: "Desenvolvido pelo Culto em Off.",
    },
    steps: (platform) => ({
      install:
        platform === "mac" ? (
          <>
            <b>Dê dois cliques no arquivo baixado</b> (<code>{FILE.mac}</code>) e siga o instalador. Se o macOS não deixar abrir, vá em{" "}
            <b>Ajustes do Sistema › Privacidade e Segurança</b> e clique em <b>Abrir Mesmo Assim</b>.
          </>
        ) : (
          <>
            <b>Abra o arquivo baixado</b> (<code>{FILE.windows}</code>) e instale. Se o Windows mostrar o SmartScreen, clique em{" "}
            <b>Mais informações</b> › <b>Executar assim mesmo</b>.
          </>
        ),
      extra: (
        <>
          <b>Siga o assistente</b>: na primeira vez, ele explica cada passo e deixa tudo pronto.
        </>
      ),
      panel: (
        <>
          <b>Ligue ao OBS</b>: em <b>OBS e atalhos</b>, o programa cria as fontes com um clique. Para o painel, abra{" "}
          <b>Painéis › Painéis personalizáveis com URL</b> e cole:
        </>
      ),
    }),
  },
  en: {
    badge: "Free software · Version",
    tagline: "Lower thirds for churches, right inside OBS Studio.",
    desc: "Put names, offerings, announcements and social media on your service stream, with ready-made templates and control inside OBS itself. Made by Culto em Off for church streaming teams.",
    seeScreen: "See what goes on screen",
    watchTutorial: "Watch the tutorial (in Portuguese)",
    opensYouTube: " (opens YouTube in a new tab)",
    fine: "Windows 10 and 11 · macOS · OBS Studio · Free",
    clips: {
      elementos: {
        label: "Church Lower Thirds elements appearing during a stream: corner badge, announcement bar, tithes and offerings card, name and schedule",
        caption: "In a real stream: the badge, announcements, offerings, name and schedule come in over the camera, each with its own animation.",
      },
      painel: {
        label: "Church Lower Thirds panel next to the OBS output: one click on the name and the switches brings each element on and off screen",
        caption: "On the left, the panel; on the right, what goes on air. Every click shows up instantly.",
      },
      controle: {
        label: "Church Lower Thirds control: switching templates with a live preview and an element being dragged in Screen positions",
        caption: "In the control: switching templates with a live preview and dragging the name to another spot on screen.",
      },
      temas: {
        label: "The same stream switching themes: every element changes shape, color and font at once",
        caption: "The same stream in three themes: the change applies to every element at once.",
      },
    },
    elements: {
      kicker: "What goes on screen",
      title: "Nine elements, one theme.",
      lead: "Each element turns on and off on its own, and all of them follow the same theme.",
      items: [
        ["Names", "Name and title of the preacher, singer or guest, typed live or saved in a list"],
        ["Tithes and offerings", "Card with a payment QR Code, a link or bank details; save several offerings"],
        ["Corner badge", "Logo, church name, “live”, time, date and messages, in a corner of the screen"],
        ["Lower bar", "Scrolling text announcements"],
        ["Schedule", "Service days and times, one day at a time"],
        ["Social media", "“Follow us” with each network's handle, one at a time or in sequence"],
        ["Comments", "A comment typed live, with the name of who wrote it"],
        ["Countdown", "The time left until the service starts"],
        ["Logo", "The church logo fixed in a corner"],
      ],
    },
    panel: {
      kicker: "The panel inside OBS",
      title: "During the service, one click per element.",
      lead: "The operator only uses the panel, without leaving OBS.",
      items: [
        ["One tab per element", "The red dot on the tab shows what is on air."],
        ["On/off switch", "Gray is off air; red is on air. The element comes in and out with the template's animation."],
        ["Ready-made list", "One click on a saved name puts it on screen. You can also type a name live."],
        ["Time on screen", "A global timer takes each element off on its own, and the pin keeps what should stay."],
        ["Service rundown", "Puts what goes on air in order and moves on with one click on “Next”."],
        ["Profile", "Switches everything at once, for example from the Sunday service to the women's meeting."],
      ],
    },
    control: {
      kicker: "The control",
      title: "Look and content, with a live preview.",
      lead: "The control opens in the browser and shows every change in a live preview.",
      items: [
        ["Global theme", "One template, one color set and one font apply to every element. Each element can also have its own look."],
        ["Screen positions", "Drag each element into place and pull the corner to resize, in horizontal or vertical layout."],
        ["Content", "Names, offerings, announcements, schedule and social media stay saved and ready for the panel."],
        ["Simple or advanced mode", "Simple shows only the essentials; advanced opens every setting."],
        ["Backup", "All settings in one file, to keep or move to another computer."],
      ],
    },
    themes: {
      kicker: "Templates and themes",
      title: "25 ready-made templates, 30 color sets.",
      lead: "Switching templates changes the shape, font and animation of every element at once, and the colors your church picked stay.",
      items: [
        ["Themed templates", "For youth, kids, women, couples, choir, band, Christmas and Easter."],
        ["Liquid glass", "The glass effect applied to any template."],
        ["Your own templates", "The program gives you a prompt for any AI to write the look of a new template."],
        ["19 fonts and 11 animations", "Included fonts, plus the ones installed on the computer, and entrance and exit animations."],
      ],
    },
    install: {
      kicker: "Installation",
      title: "Install in three steps.",
      steps: [
        [
          "Install",
          "Download the installer for your system and run it. On Windows, if SmartScreen appears: More info › Run anyway. On a Mac, if it won't open: System Settings › Privacy & Security › Open Anyway.",
        ],
        ["Follow the wizard", "The first time, an illustrated wizard explains each step and gets everything ready. If you already know it, you can skip it."],
        [
          "Connect to OBS",
          <>
            In OBS and shortcuts, the program creates the browser sources with one click. The panel goes under Docks › Custom Browser Docks, with the
            address <code>{CLT_DOCK_URL}</code>.
          </>,
        ],
      ],
      caption: "Other Church Lower Thirds features",
      more: [
        ["Profiles", "Keep separate sets (church name, logo, look, names, offerings and texts) for each service or event"],
        ["Name list", "Pasted in or imported from a CSV file, with search in the panel"],
        ["Vertical layout", "Dedicated sources at 1080 × 1920 for vertical streams"],
        ["Stream Deck and Companion", "HTTP addresses to show and hide elements, no plugin needed"],
        ["Sharing", "Your own templates and profiles travel in a file from one church to another"],
        ["Updates", "The panel tells you when there is a new version and updates with one click"],
        ["Languages", "Portuguese (Brazil and Portugal), English, Spanish, Italian and German"],
      ],
    },
    how: {
      kicker: "How it works",
      title: "Everything runs on the streaming computer.",
      diagramLabel: "The panel in OBS and the control in the browser send requests to the program, which updates the graphics in OBS",
      nodes: {
        obs: ["In OBS", "Panel", "Turns each element on and off during the service"],
        browser: ["In the browser", "Control", "Look and content, with a live preview"],
        app: ["In the background", "Program", "Keeps the settings and knows what is on air"],
        out: ["Browser sources", "Graphics in OBS", "Transparent background, over the camera"],
      },
      arrows: ["requests", "updates"],
      points: [
        <>
          <b>The program</b> runs in the background and starts with the computer. It keeps the settings and knows what should be on air.
        </>,
        <>
          <b>The graphics</b> go into OBS as browser sources with a transparent background. There is one source with every element and one for each
          element, if you prefer to split them by scene.
        </>,
        <>
          <b>The panel</b> is a dock inside OBS. That’s where the operator turns each element on and off during the service.
        </>,
        <>
          <b>The control</b> opens in the browser, with a live preview. That’s where the look and content are prepared before the service.
        </>,
      ],
      note: "The panel and the control only send requests; the program is what updates the graphics. That's why changes show up instantly, without reloading the sources in OBS.",
    },
    final: {
      kicker: "Free download",
      title: `Download ${CLT.name}.`,
      lead: "Free. Works with OBS Studio on Windows 10 and 11 and on macOS, in Portuguese, English, Spanish, Italian and German. Sign up in 10 seconds and the download unlocks right away.",
      first: "First time?",
      watch: "Watch the video tutorial (in Portuguese)",
      credits: "Developed by Culto em Off.",
    },
    steps: (platform) => ({
      install:
        platform === "mac" ? (
          <>
            <b>Double-click the downloaded file</b> (<code>{FILE.mac}</code>) and follow the installer. If macOS won’t let it open, go to{" "}
            <b>System Settings › Privacy &amp; Security</b> and click <b>Open Anyway</b>.
          </>
        ) : (
          <>
            <b>Open the downloaded file</b> (<code>{FILE.windows}</code>) and install. If Windows shows SmartScreen, click <b>More info</b> ›{" "}
            <b>Run anyway</b>.
          </>
        ),
      extra: (
        <>
          <b>Follow the wizard</b>: the first time, it explains each step and gets everything ready.
        </>
      ),
      panel: (
        <>
          <b>Connect to OBS</b>: in <b>OBS and shortcuts</b>, the program creates the sources with one click. For the panel, open{" "}
          <b>Docks › Custom Browser Docks</b> and paste:
        </>
      ),
    }),
  },
  es: {
    badge: "Software gratuito · Versión",
    tagline: "Lower thirds para iglesias, directo en OBS Studio.",
    desc: "Pon nombres, ofrendas, avisos y redes sociales en la transmisión del culto, con plantillas listas y control dentro del propio OBS. Creado por Culto em Off para equipos de transmisión de iglesias.",
    seeScreen: "Ver lo que sale en pantalla",
    watchTutorial: "Ver el tutorial (en portugués)",
    opensYouTube: " (abre YouTube en una pestaña nueva)",
    fine: "Windows 10 y 11 · macOS · OBS Studio · Gratis",
    clips: {
      elementos: {
        label: "Elementos de Church Lower Thirds entrando en pantalla durante una transmisión: sello, barra de avisos, tarjeta de diezmos y ofrendas, nombre y agenda",
        caption: "En una transmisión real: el sello, los avisos, las ofrendas, el nombre y la agenda entran sobre la cámara, cada uno con su animación.",
      },
      painel: {
        label: "Panel de Church Lower Thirds junto a la salida de OBS: un clic en el nombre y en los interruptores hace entrar y salir cada elemento",
        caption: "A la izquierda, el panel; a la derecha, lo que sale al aire. Cada clic aparece al instante.",
      },
      controle: {
        label: "Control de Church Lower Thirds: cambio de plantilla con vista previa en vivo y un elemento arrastrado en Posiciones en pantalla",
        caption: "En el control: el cambio de plantilla con vista previa en vivo y el nombre arrastrado a otro lugar de la pantalla.",
      },
      temas: {
        label: "La misma transmisión cambiando de tema: todos los elementos cambian de forma, color y fuente al mismo tiempo",
        caption: "La misma transmisión en tres temas: el cambio vale para todos los elementos a la vez.",
      },
    },
    elements: {
      kicker: "Lo que sale en pantalla",
      title: "Nueve elementos, un solo tema.",
      lead: "Cada elemento se activa y desactiva solo, y todos siguen el mismo tema.",
      items: [
        ["Nombres", "Nombre y cargo del predicador, cantante o invitado, escritos en el momento o guardados en una lista"],
        ["Ofrendas y diezmos", "Tarjeta con código QR de pago, de enlace o con los datos bancarios; varias ofrendas guardadas"],
        ["Sello superior", "Logo, nombre de la iglesia, “en vivo”, hora, fecha y mensajes, en una esquina de la pantalla"],
        ["Barra inferior", "Avisos en texto que se desplaza"],
        ["Agenda", "Días y horarios de los cultos, un día a la vez"],
        ["Redes sociales", "“Síguenos” con el @ de cada red, una a la vez o en secuencia"],
        ["Comentarios", "Un comentario escrito en el momento, con el nombre de quien lo escribió"],
        ["Cuenta regresiva", "El tiempo que falta para que empiece el culto"],
        ["Logo", "El logo de la iglesia fijo en una esquina"],
      ],
    },
    panel: {
      kicker: "El panel dentro de OBS",
      title: "Durante el culto, un clic por elemento.",
      lead: "El operador solo usa el panel, sin salir de OBS.",
      items: [
        ["Una pestaña por elemento", "El punto rojo en la pestaña muestra lo que está al aire."],
        ["Interruptor", "Gris es fuera del aire; rojo es al aire. El elemento entra y sale con la animación de la plantilla."],
        ["Lista preparada", "Un clic en un nombre guardado lo pone en pantalla. También puedes escribir un nombre en el momento."],
        ["Tiempo en pantalla", "Un tiempo global quita cada elemento solo, y el alfiler fija lo que debe quedarse."],
        ["Guion del culto", "Ordena lo que sale al aire y avanza con un clic en “Siguiente”."],
        ["Perfil", "Cambia todo a la vez, por ejemplo del culto del domingo a la reunión de mujeres."],
      ],
    },
    control: {
      kicker: "El control",
      title: "Apariencia y contenido, con vista previa en vivo.",
      lead: "El control se abre en el navegador y muestra, en una vista previa en vivo, todo lo que cambias.",
      items: [
        ["Tema global", "Una plantilla, un conjunto de colores y una fuente valen para todos los elementos. Cada elemento puede tener su propia apariencia."],
        ["Posiciones en pantalla", "Arrastra cada elemento a su lugar y tira de la esquina para cambiar el tamaño, en diseño horizontal o vertical."],
        ["Contenido", "Nombres, ofrendas, avisos, agenda y redes quedan guardados y listos para el panel."],
        ["Modo simple o avanzado", "El simple muestra solo lo esencial; el avanzado abre todos los ajustes."],
        ["Copia de seguridad", "Toda la configuración en un archivo, para guardar o llevar a otra computadora."],
      ],
    },
    themes: {
      kicker: "Plantillas y temas",
      title: "25 plantillas listas, 30 conjuntos de colores.",
      lead: "Cambiar de plantilla cambia la forma, la fuente y la animación de todos los elementos a la vez, y los colores que eligió la iglesia se mantienen.",
      items: [
        ["Plantillas temáticas", "Para jóvenes, niños, mujeres, matrimonios, coro, banda, Navidad y Pascua."],
        ["Vidrio líquido", "El efecto de vidrio aplicado a cualquier plantilla."],
        ["Plantillas propias", "El programa te da un prompt para que cualquier IA escriba la apariencia de una plantilla nueva."],
        ["19 fuentes y 11 animaciones", "Fuentes incluidas, además de las instaladas en la computadora, y animaciones de entrada y salida."],
      ],
    },
    install: {
      kicker: "Instalación",
      title: "Instala en tres pasos.",
      steps: [
        [
          "Instala",
          "Descarga el instalador de tu sistema y ejecútalo. En Windows, si aparece SmartScreen: Más información › Ejecutar de todas formas. En Mac, si no deja abrirlo: Ajustes del Sistema › Privacidad y seguridad › Abrir igualmente.",
        ],
        ["Sigue el asistente", "La primera vez, un asistente ilustrado explica cada paso y deja todo listo. Si ya lo conoces, puedes saltarlo."],
        [
          "Conéctalo a OBS",
          <>
            En OBS y atajos, el programa crea las fuentes de navegador con un clic. El panel se agrega en Paneles › Paneles de navegador personalizados,
            con la dirección <code>{CLT_DOCK_URL}</code>.
          </>,
        ],
      ],
      caption: "Otras funciones de Church Lower Thirds",
      more: [
        ["Perfiles", "Guardan conjuntos separados (nombre de la iglesia, logo, apariencia, nombres, ofrendas y textos) para cada culto o evento"],
        ["Lista de nombres", "Se pega o se importa desde un archivo CSV, con búsqueda en el panel"],
        ["Diseño vertical", "Fuentes propias en 1080 × 1920 para transmisiones en vertical"],
        ["Stream Deck y Companion", "Direcciones HTTP para mostrar y ocultar los elementos, sin plugin"],
        ["Compartir", "Las plantillas propias y los perfiles viajan en un archivo de una iglesia a otra"],
        ["Actualización", "El panel avisa cuando hay una versión nueva y actualiza con un clic"],
        ["Idiomas", "Portugués (Brasil y Portugal), inglés, español, italiano y alemán"],
      ],
    },
    how: {
      kicker: "Cómo funciona",
      title: "Todo corre en la computadora de la transmisión.",
      diagramLabel: "El panel en OBS y el control en el navegador envían pedidos al programa, que actualiza los gráficos en OBS",
      nodes: {
        obs: ["En OBS", "Panel", "Activa y desactiva cada elemento durante el culto"],
        browser: ["En el navegador", "Control", "Apariencia y contenido, con vista previa en vivo"],
        app: ["En segundo plano", "Programa", "Guarda la configuración y sabe qué está al aire"],
        out: ["Fuentes de navegador", "Gráficos en OBS", "Fondo transparente, sobre la cámara"],
      },
      arrows: ["pedidos", "actualiza"],
      points: [
        <>
          <b>El programa</b> queda en segundo plano y se inicia con la computadora. Guarda la configuración y sabe qué debe estar al aire.
        </>,
        <>
          <b>Los gráficos</b> entran en OBS como fuentes de navegador con fondo transparente. Hay una fuente con todos los elementos y una para cada
          elemento, para quien prefiere separarlos por escena.
        </>,
        <>
          <b>El panel</b> es un panel acoplable dentro de OBS. Ahí el operador activa y desactiva cada elemento durante el culto.
        </>,
        <>
          <b>El control</b> se abre en el navegador, con vista previa en vivo. Ahí se preparan la apariencia y el contenido antes del culto.
        </>,
      ],
      note: "El panel y el control solo envían pedidos; quien actualiza los gráficos es el programa. Por eso lo que cambias aparece al instante, sin recargar las fuentes en OBS.",
    },
    final: {
      kicker: "Descarga gratuita",
      title: `Descarga ${CLT.name}.`,
      lead: "Gratis. Funciona con OBS Studio en Windows 10 y 11 y en macOS, en portugués, inglés, español, italiano y alemán. Te registras en 10 segundos y la descarga se libera al instante.",
      first: "¿Primera vez?",
      watch: "Mira el video tutorial (en portugués)",
      credits: "Desarrollado por Culto em Off.",
    },
    steps: (platform) => ({
      install:
        platform === "mac" ? (
          <>
            <b>Haz doble clic en el archivo descargado</b> (<code>{FILE.mac}</code>) y sigue el instalador. Si macOS no deja abrirlo, ve a{" "}
            <b>Ajustes del Sistema › Privacidad y seguridad</b> y haz clic en <b>Abrir igualmente</b>.
          </>
        ) : (
          <>
            <b>Abre el archivo descargado</b> (<code>{FILE.windows}</code>) e instala. Si Windows muestra SmartScreen, haz clic en{" "}
            <b>Más información</b> › <b>Ejecutar de todas formas</b>.
          </>
        ),
      extra: (
        <>
          <b>Sigue el asistente</b>: la primera vez, explica cada paso y deja todo listo.
        </>
      ),
      panel: (
        <>
          <b>Conéctalo a OBS</b>: en <b>OBS y atajos</b>, el programa crea las fuentes con un clic. Para el panel, abre{" "}
          <b>Paneles › Paneles de navegador personalizados</b> y pega:
        </>
      ),
    }),
  },
};

function Checks({ items }: { items: [string, string][] }) {
  return (
    <ul className="cltp-checks">
      {items.map(([t, d]) => (
        <li key={t}>
          <b>{t}.</b> {d}
        </li>
      ))}
    </ul>
  );
}

function Clip({ name, w, h, text }: { name: string; w: number; h: number; text: ClipText }) {
  return (
    <figure className="cltp-clip">
      <div className="cltp-clip__frame">
        <LoopVideo src={`${MEDIA}/${name}.mp4`} poster={`${MEDIA}/${name}.webp`} width={w} height={h} label={text.label} />
      </div>
      <figcaption>{text.caption}</figcaption>
    </figure>
  );
}

/** "Como funciona": duas origens de comando, um programa, os gráficos no OBS */
function HowDiagram({ t }: { t: Text["how"] }) {
  const node = ([small, b, span]: [string, string, string], cls = "") => (
    <div className={`cltp-node${cls}`}>
      <small>{small}</small>
      <b>{b}</b>
      <span>{span}</span>
    </div>
  );
  return (
    <div className="cltp-flow" role="img" aria-label={t.diagramLabel}>
      <div className="cltp-flow__col">
        {node(t.nodes.obs)}
        {node(t.nodes.browser)}
      </div>
      <div className="cltp-flow__arrow" aria-hidden="true">
        <span>{t.arrows[0]}</span>
      </div>
      {node(t.nodes.app, " cltp-node--main")}
      <div className="cltp-flow__arrow" aria-hidden="true">
        <span>{t.arrows[1]}</span>
      </div>
      {node(t.nodes.out, " cltp-node--out")}
    </div>
  );
}

type Props = {
  downloadUrl: string;
  /** instalador do macOS */
  downloadUrlMac: string;
  action: (input: DownloadLeadInput) => Promise<DownloadLeadResult>;
  /** registra o clique em "Baixar" no cadastro */
  registerDownload?: RegisterDownload;
  /** idioma da página (pt em /softwares, en em /en/softwares, es em /es/softwares) */
  lang?: Lang;
};

/** Página do Church Lower Thirds (lançamento): o que vai para a tela, como funciona, painel, controle, modelos e download com cadastro. */
export default function ChurchLowerThirdsView({ downloadUrl, downloadUrlMac, action, registerDownload, lang = "pt" }: Props) {
  const t = T[lang];
  const loc = (l: string) => (lang === "pt" ? l : `${l} (${lang})`);
  const download = (location: string) => (
    <div className="dl-group">
      {(["windows", "mac"] as const).map((platform) => (
        <DownloadModal
          key={platform}
          platform={platform}
          source={CLT.id}
          productName={CLT.name}
          tutorialUrl={CLT_TUTORIAL_URL}
          downloadUrl={platform === "mac" ? downloadUrlMac : downloadUrl}
          macRequirements=""
          panelUrl={CLT_DOCK_URL}
          action={action}
          registerDownload={registerDownload}
          location={loc(location)}
          lang={lang}
          sideImage={{ src: `${MEDIA}/elementos.webp`, alt: "", width: 640, height: 360 }}
          steps={t.steps(platform)}
        />
      ))}
    </div>
  );
  const tutorialLink = (location: string, label: string) => (
    <a
      className={location === "topo" ? "swp-hero__link" : undefined}
      href={CLT_TUTORIAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-track="select_content"
      data-track-label={`Tutorial ${CLT.name}`}
      data-track-location={loc(location)}
    >
      {label}
      <span className="sr-only">{t.opensYouTube}</span>
    </a>
  );

  return (
    <>
      <header className="swp-hero ptzp-hero cltp-hero">
        <div className="ptzp-hero__inner">
          <div className="swp-hero__text">
            <LangSwitch lang={lang} slug={CLT.id} />
            <p className="swp-hero__channel">
              <span aria-hidden="true" />
              {t.badge} {CLT_VERSION}
            </p>
            <h1 className="swp-hero__title">{CLT.name}</h1>
            <p className="swp-hero__tagline">{t.tagline}</p>
            <p className="swp-hero__desc">{t.desc}</p>
            <div className="swp-hero__actions">
              {download("topo")}
              <a className="swp-hero__link" href="#elementos">
                {t.seeScreen}
              </a>
              {/* tutorial no YouTube (pedido do Jonas em 05/12/2026) */}
              {tutorialLink("topo", t.watchTutorial)}
            </div>
            <p className="ptzp-hero__fine">{t.fine}</p>
          </div>
          <Clip name="elementos" w={640} h={360} text={t.clips.elementos} />
        </div>
      </header>

      <section id="elementos" className="swp-section" aria-labelledby="clt-elementos">
        <div className="swp-section__inner">
          <p className="swp-kicker">{t.elements.kicker}</p>
          <h2 id="clt-elementos" className="swp-title">
            {t.elements.title}
          </h2>
          <p className="swp-lead">{t.elements.lead}</p>
          <dl className="cltp-elements">
            {t.elements.items.map(([k, v], i) => (
              <div key={k} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                <dt>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {k}
                </dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="clt-painel">
        <div className="swp-section__inner cltp-split">
          <div>
            <p className="swp-kicker">{t.panel.kicker}</p>
            <h2 id="clt-painel" className="swp-title">
              {t.panel.title}
            </h2>
            <p className="swp-lead">{t.panel.lead}</p>
            <Checks items={t.panel.items} />
          </div>
          <Clip name="painel" w={1100} h={508} text={t.clips.painel} />
        </div>
      </section>

      <section className="swp-section" aria-labelledby="clt-controle">
        <div className="swp-section__inner cltp-split cltp-split--reverse">
          <div>
            <p className="swp-kicker">{t.control.kicker}</p>
            <h2 id="clt-controle" className="swp-title">
              {t.control.title}
            </h2>
            <p className="swp-lead">{t.control.lead}</p>
            <Checks items={t.control.items} />
          </div>
          <Clip name="controle" w={1000} h={562} text={t.clips.controle} />
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="clt-modelos">
        <div className="swp-section__inner cltp-split">
          <div>
            <p className="swp-kicker">{t.themes.kicker}</p>
            <h2 id="clt-modelos" className="swp-title">
              {t.themes.title}
            </h2>
            <p className="swp-lead">{t.themes.lead}</p>
            <Checks items={t.themes.items} />
          </div>
          <Clip name="temas" w={600} h={338} text={t.clips.temas} />
        </div>
      </section>

      <section className="swp-section" aria-labelledby="clt-mais">
        <div className="swp-section__inner ptzp-req">
          <div>
            <p className="swp-kicker">{t.install.kicker}</p>
            <h2 id="clt-mais" className="swp-title">
              {t.install.title}
            </h2>
            <ol className="swp-steps ptzp-steps">
              {t.install.steps.map(([h, p], i) => (
                <li key={h}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
          <table className="ptzp-table">
            <caption className="sr-only">{t.install.caption}</caption>
            <tbody>
              {t.install.more.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="clt-como">
        <div className="swp-section__inner">
          <p className="swp-kicker">{t.how.kicker}</p>
          <h2 id="clt-como" className="swp-title">
            {t.how.title}
          </h2>
          <HowDiagram t={t.how} />
          <ul className="cltp-checks cltp-checks--grid">
            {t.how.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
          <p className="ptzp-note">{t.how.note}</p>
        </div>
      </section>

      <section id="download" className="swp-section swp-download" aria-labelledby="clt-download">
        <div className="swp-section__inner ptzp-final">
          <p className="swp-kicker">{t.final.kicker}</p>
          <h2 id="clt-download" className="swp-title">
            {t.final.title}
          </h2>
          <p className="swp-lead">{t.final.lead}</p>
          <div className="ptzp-final__cta">{download("rodapé")}</div>
          <p className="swp-lead">
            {t.final.first} {tutorialLink("rodapé", t.final.watch)}.
          </p>
          <p className="ptzp-credits">{t.final.credits}</p>
        </div>
      </section>
    </>
  );
}
