import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SOFTWARE } from "@/config/software";
import type { DownloadLeadInput, DownloadLeadResult, RegisterDownload } from "@/lib/leads";
import DownloadModal from "./DownloadModal";
import LangSwitch from "./LangSwitch";
import type { Lang } from "./i18n";
import "@/components/sections/software/software.css";
import "./software-page.css";

const PTZ = SOFTWARE.find((s) => s.id === "ptz-control-web")!;

/** endereço do painel (para colar no OBS ou abrir no navegador) */
export const PTZ_PANEL_URL = "http://127.0.0.1:8765/obs";
/** vídeo tutorial (enviado pelo Jonas em 21/11/2026); vazio = botão "em breve" no popup */
export const PTZ_TUTORIAL_URL = "https://www.youtube.com/watch?v=ISkOzuhff04";
export const PTZ_VERSION = "1.4.0";
const IMG = "/images/softwares/ptz-control-web";
const YOUTUBE = "https://www.youtube.com/@CultoemOff";

/** ícones dos recursos (mesma ordem da lista em cada idioma) */
const FEATURE_ICONS = [
  "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4",
  "M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14 14h-4l-1.6 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3",
  "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2",
  "M12 4v16M4 12h16M12 4l-3 3M12 4l3 3M12 20l-3-3M12 20l3-3",
  "M6 4h12v16l-6-4-6 4z",
  "M3 7h11v10H3zM14 10l7-3v10l-7-3",
  "M5 12h14M5 12l3-3M5 12l3 3M19 12l-3-3M19 12l-3 3",
  "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4",
  "M4 5h16v11H4zM9 20h6M12 16v4",
  "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  "M12 4v10m0 0-4-4m4 4 4-4M5 20h14",
  "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
];

type Text = {
  badge: string;
  tagline: string;
  desc: string;
  seeNew: string;
  fine: string;
  heroAlt: string;
  tracking: { kicker: string; title: string; lead: string; points: string[]; note: string; alt: string; caption: string; img: string };
  gamepad: { kicker: string; title: string; lead: string; caption: string; map: [string, string][]; alt: string };
  phone: { kicker: string; title: string; lead: string; points: ReactNode[]; qrAlt: string; note: string; phoneAlt: string };
  features: { kicker: string; title: string; items: [string, string][] };
  obs: { kicker: string; title: string; lead: string; where: ReactNode[]; alt: string };
  cameras: { kicker: string; title: string; lead: string; alt: string };
  req: {
    kicker: string;
    title: string;
    steps: [string, string][];
    updates: ReactNode;
    blog: boolean;
    caption: string;
    rows: [string, string][];
  };
  news: { kicker: string; title: string; items: [string, string][] };
  final: { kicker: string; title: string; lead: string; credits: (yt: ReactNode) => ReactNode };
  sideAlt: string;
};

const T: Record<Lang, Text> = {
  pt: {
    badge: "Software gratuito · versão",
    tagline: "A câmera segue o pregador sozinha. E você controla o resto com um controle de videogame.",
    desc: PTZ.description,
    seeNew: "Ver as novidades",
    fine: "Windows 10 e 11 · macOS 13.5+ · Gratuito",
    heroAlt: "Painel do PTZ Control Web com 4 câmeras, controles de movimento e zoom e 15 presets com nome",
    tracking: {
      kicker: "Rastreio automático · beta",
      title: "A câmera acompanha quem está no palco.",
      lead: "O PTZ Control Web olha a imagem da câmera no OBS, encontra a pessoa e move a câmera para mantê-la no quadro. Funciona com qualquer câmera PTZ cadastrada, mesmo as que não têm rastreio próprio.",
      points: [
        "Clique na pessoa para escolher quem seguir",
        "Pessoa à esquerda, no centro ou à direita do quadro",
        "Ritmo calmo, normal ou rápido",
        "Segue pelo rosto em plano fechado",
        "Um toque na câmera ou num preset devolve o controle manual",
      ],
      note: "Recurso em beta. Precisa do OBS aberto com o servidor WebSocket ligado.",
      alt: "Quadro de rastreio do PTZ Control Web seguindo uma pessoa no palco, com a moldura verde e as opções de posição e ritmo",
      caption: "A imagem da câmera nesta tela é uma ilustração.",
      img: "tracking-panel-pt.webp",
    },
    gamepad: {
      kicker: "Controle de videogame",
      title: "Opere a câmera com um controle de videogame.",
      lead: "Conecte um controle comum, por USB ou Bluetooth, e faça tudo sem mouse: mover, dar zoom, focar, chamar e salvar presets, trocar de câmera e ligar o rastreio.",
      caption: "O que cada botão do controle faz",
      map: [
        ["Analógico esquerdo", "Move a câmera, inclusive nas diagonais"],
        ["Analógico direito (cima e baixo)", "Aumenta e diminui a velocidade (1 a 20)"],
        ["RT / LT (gatilhos)", "Zoom + / Zoom −"],
        ["RB / LB", "Foco longe / Foco perto"],
        ["X", "Foco automático"],
        ["Direcional (setas)", "Escolhe um preset"],
        ["A / Y", "Chama / salva o preset escolhido"],
        ["B", "Passa para a próxima câmera"],
        ["L3 (clique do analógico esquerdo)", "Liga e desliga o rastreio automático"],
      ],
      alt: "Controle de videogame movendo uma câmera OBSBOT Tiny 2",
    },
    phone: {
      kicker: "Controle pelo celular",
      title: "O celular vira controle remoto.",
      lead: "Leia o QR Code nas configurações e controle as câmeras pelo celular ou tablet: joystick, zoom, presets e troca de câmera. Funciona na mesma rede do computador, com senha opcional.",
      points: [
        <>
          Ative em <b>Configurações → Geral → Acesso pelo celular</b>
        </>,
        "Escolha o que o celular mostra: controle e presets, só o controle ou só os presets",
        "“Gerar novo QR Code” tira o acesso de quem já tinha lido o anterior",
        "O celular não alcança as configurações nem os dados das câmeras",
      ],
      qrAlt: "Opção Acesso pelo celular nas configurações, com o QR Code, a escolha do que o celular mostra e a senha opcional",
      note: "Só na mesma rede (Wi-Fi ou cabo): não funciona pela internet.",
      phoneAlt: "Tela do PTZ Control Web no celular, com as câmeras, o joystick, o zoom, o Home e a velocidade",
    },
    features: {
      kicker: "Recursos",
      title: "Tudo o que a operação de câmeras do culto precisa.",
      items: [
        ["Rastreio automático (beta)", "A câmera segue a pessoa pela imagem; um clique escolhe quem seguir."],
        ["Controle de videogame", "Controle comum por USB ou Bluetooth."],
        ["Controle pelo celular", "Na mesma rede, lendo um QR Code."],
        ["Pan, tilt, zoom, foco e Home", "Com velocidade de 1 a 20."],
        ["Presets com nome", "Clique para chamar, botão direito para salvar, teclas 1 a 0 como atalho."],
        ["Até 8 câmeras", "Com indicador de câmera respondendo."],
        ["Vários protocolos", "VISCA over IP, VISCA Serial, ONVIF e USB (UVC), como a OBSBOT Tiny 2."],
        ["Busca de câmeras na rede", "Encontra as câmeras ONVIF e preenche o cadastro."],
        ["Integração com o OBS Studio", "Troca de câmera pela cena, indicação PGM/PVW e teclas de atalho."],
        ["Stream Deck, Ulanzi e Companion", "Plugins para Elgato Stream Deck e Ulanzi Deck (D200); Bitfocus Companion por HTTP."],
        ["Backup e restauração", "Das câmeras, dos presets e das configurações."],
        ["Atualização pelo próprio programa", "Sobre → Procurar atualizações."],
        ["Do seu jeito", "Português, inglês, espanhol e alemão · tema claro ou escuro · layout horizontal ou vertical."],
      ],
    },
    obs: {
      kicker: "Dentro do OBS",
      title: "O painel fica ao lado da sua live.",
      lead: "O painel abre no endereço abaixo e pode ser usado em três lugares:",
      where: [
        <>
          <b>OBS Studio</b>, como painel (Painéis › Painéis personalizáveis com URL…).
        </>,
        <>
          <b>Direto no navegador</b>, abrindo o mesmo endereço.
        </>,
        <>
          <b>Outros softwares</b> compatíveis com fonte de navegador.
        </>,
      ],
      alt: "Painel vertical do PTZ Control Web em tema claro, como fica numa doca estreita do OBS",
    },
    cameras: {
      kicker: "Câmeras",
      title: "Rede, serial ou USB: cadastre e opere.",
      lead: "Use câmeras de rede com VISCA ou ONVIF, câmeras com VISCA Serial ou câmeras USB, como a OBSBOT Tiny 2. A busca na rede encontra as câmeras ONVIF para você cadastrar com um clique.",
      alt: "Tela de cadastro de câmera com a busca na rede mostrando duas câmeras encontradas",
    },
    req: {
      kicker: "Requisitos e instalação",
      title: "Instale em três passos.",
      steps: [
        ["Baixe o instalador do seu sistema", "Escolha Windows ou macOS, cadastre-se e baixe. O passo a passo de cada sistema aparece junto com o download."],
        [
          "Instale",
          "No Windows, se aparecer o SmartScreen: Mais informações › Executar assim mesmo. No Mac, na primeira vez: Ajustes do Sistema › Privacidade e Segurança › Abrir Mesmo Assim.",
        ],
        ["Coloque no OBS", "O programa inicia junto com o computador. No OBS, adicione o painel em Painéis › Painéis personalizáveis com URL…."],
      ],
      updates: (
        <>
          Atualizações: <b>Configurações → Sobre → Procurar atualizações → Baixar e instalar</b>.
        </>
      ),
      blog: true,
      caption: "Requisitos do PTZ Control Web",
      rows: [
        ["Sistema", "Windows 10 ou 11 (64 bits) ou macOS 13.5 ou mais novo (Apple Silicon e Intel)"],
        ["OBS Studio", "Versão 33 ou mais nova (o painel também abre direto no navegador)"],
        ["Troca de câmera pela cena e rastreio", "Servidor WebSocket do OBS ligado"],
        ["Controle pelo celular", "Celular na mesma rede do computador (Wi-Fi ou cabo)"],
        ["Câmeras", "VISCA over IP (UDP/TCP), VISCA Serial, ONVIF ou USB (UVC)"],
        ["Internet", "Só para baixar e atualizar; o controle das câmeras é local"],
      ],
    },
    news: {
      kicker: "Novidades",
      title: "O que mudou nas últimas versões.",
      items: [
        ["1.4.0", "Controle pelo celular na mesma rede: QR Code, joystick, presets e troca de câmera."],
        ["1.3.0", "Rastreio automático pela imagem, com clique para seguir. Configurações revisadas."],
        ["1.2.3", "Câmeras USB: preset e Home em passos curtos."],
        ["1.2.2", "Cada usuário do computador com as suas configurações."],
        ["1.2.1", "Presets a partir de 1 e versão no rodapé."],
        ["1.2.0", "Versão para macOS, publicada junto com a de Windows."],
      ],
    },
    final: {
      kicker: "Download gratuito",
      title: `Baixe o ${PTZ.name}.`,
      lead: "Gratuito, para Windows e macOS. Você se cadastra em 10 segundos e o download é liberado na hora.",
      credits: (yt) => (
        <>
          Desenvolvido por {yt}. Projeto criado por Jonas Silva e Daniel Frizzatti. Jonas é o criador do Culto em Off, projeto voltado a compartilhar
          conhecimento, ferramentas e soluções para áudio, vídeo, transmissão e tecnologia em igrejas. Daniel é designer e desenvolvedor, contribuindo
          com o desenvolvimento e a experiência do PTZ Control Web.
        </>
      ),
    },
    sideAlt: "Controle de videogame movendo uma OBSBOT Tiny 2",
  },
  en: {
    badge: "Free software · version",
    tagline: "The camera follows the preacher on its own. And you run the rest with a game controller.",
    desc: "Free PTZ camera control inside OBS Studio. Automatic tracking from the video image, game controller and phone control, named presets and up to 8 network, serial or USB cameras. For Windows and macOS.",
    seeNew: "See what's new",
    fine: "Windows 10 and 11 · macOS 13.5+ · Free",
    heroAlt: "PTZ Control Web panel with 4 cameras, movement and zoom controls and 15 named presets",
    tracking: {
      kicker: "Automatic tracking · beta",
      title: "The camera follows whoever is on stage.",
      lead: "PTZ Control Web looks at the camera image in OBS, finds the person and moves the camera to keep them in frame. It works with any PTZ camera you add, even ones without built-in tracking.",
      points: [
        "Click the person to choose who to follow",
        "Person on the left, center or right of the frame",
        "Calm, normal or fast pace",
        "Follows the face in close-up shots",
        "Touching the camera controls or a preset gives you manual control back",
      ],
      note: "Beta feature. Requires OBS open with the WebSocket server turned on.",
      alt: "PTZ Control Web tracking view following a person on stage, with the green frame and the position and pace options",
      caption: "The camera image on this screen is an illustration.",
      img: "tracking-panel-en.webp",
    },
    gamepad: {
      kicker: "Game controller",
      title: "Run the camera with a game controller.",
      lead: "Connect a regular controller, over USB or Bluetooth, and do everything without a mouse: move, zoom, focus, recall and save presets, switch cameras and turn on tracking.",
      caption: "What each controller button does",
      map: [
        ["Left stick", "Moves the camera, diagonals included"],
        ["Right stick (up and down)", "Raises and lowers the speed (1 to 20)"],
        ["RT / LT (triggers)", "Zoom + / Zoom −"],
        ["RB / LB", "Focus far / Focus near"],
        ["X", "Autofocus"],
        ["D-pad", "Picks a preset"],
        ["A / Y", "Recalls / saves the selected preset"],
        ["B", "Moves to the next camera"],
        ["L3 (left stick click)", "Turns automatic tracking on and off"],
      ],
      alt: "Game controller moving an OBSBOT Tiny 2 camera",
    },
    phone: {
      kicker: "Phone control",
      title: "Your phone becomes a remote control.",
      lead: "Scan the QR Code in the settings and control the cameras from a phone or tablet: joystick, zoom, presets and camera switching. Works on the same network as the computer, with an optional password.",
      points: [
        <>
          Turn it on in <b>Settings → General → Phone access</b>
        </>,
        "Choose what the phone shows: controls and presets, controls only or presets only",
        "“Generate new QR Code” removes access for anyone who scanned the previous one",
        "The phone can't reach the settings or the camera data",
      ],
      qrAlt: "Phone access option in the settings, with the QR Code, the choice of what the phone shows and the optional password",
      note: "Same network only (Wi-Fi or cable): it doesn't work over the internet. Screenshots in Portuguese.",
      phoneAlt: "PTZ Control Web on a phone, with the cameras, the joystick, zoom, Home and speed",
    },
    features: {
      kicker: "Features",
      title: "Everything church camera operation needs.",
      items: [
        ["Automatic tracking (beta)", "The camera follows the person from the image; one click picks who to follow."],
        ["Game controller", "A regular USB or Bluetooth controller."],
        ["Phone control", "On the same network, by scanning a QR Code."],
        ["Pan, tilt, zoom, focus and Home", "With speed from 1 to 20."],
        ["Named presets", "Click to recall, right-click to save, keys 1 to 0 as shortcuts."],
        ["Up to 8 cameras", "With a camera-responding indicator."],
        ["Several protocols", "VISCA over IP, VISCA Serial, ONVIF and USB (UVC), like the OBSBOT Tiny 2."],
        ["Network camera search", "Finds ONVIF cameras and fills in the setup."],
        ["OBS Studio integration", "Camera switching by scene, PGM/PVW indicator and hotkeys."],
        ["Stream Deck, Ulanzi and Companion", "Plugins for Elgato Stream Deck and Ulanzi Deck (D200); Bitfocus Companion over HTTP."],
        ["Backup and restore", "Cameras, presets and settings."],
        ["Built-in updates", "About → Check for updates."],
        ["Your way", "Portuguese, English, Spanish and German · light or dark theme · horizontal or vertical layout."],
      ],
    },
    obs: {
      kicker: "Inside OBS",
      title: "The panel sits right next to your live stream.",
      lead: "The panel opens at the address below and can be used in three places:",
      where: [
        <>
          <b>OBS Studio</b>, as a dock (Docks › Custom Browser Docks…).
        </>,
        <>
          <b>Directly in the browser</b>, opening the same address.
        </>,
        <>
          <b>Other software</b> that supports a browser source.
        </>,
      ],
      alt: "PTZ Control Web vertical panel in light theme, as it looks in a narrow OBS dock",
    },
    cameras: {
      kicker: "Cameras",
      title: "Network, serial or USB: add them and operate.",
      lead: "Use network cameras with VISCA or ONVIF, cameras with VISCA Serial or USB cameras such as the OBSBOT Tiny 2. The network search finds ONVIF cameras so you can add them with one click.",
      alt: "Camera setup screen with the network search showing two cameras found",
    },
    req: {
      kicker: "Requirements and installation",
      title: "Install in three steps.",
      steps: [
        ["Download the installer for your system", "Choose Windows or macOS, sign up and download. The step-by-step for each system appears with the download."],
        [
          "Install",
          "On Windows, if SmartScreen appears: More info › Run anyway. On a Mac, the first time: System Settings › Privacy & Security › Open Anyway.",
        ],
        ["Add it to OBS", "The program starts with the computer. In OBS, add the panel under Docks › Custom Browser Docks…."],
      ],
      updates: (
        <>
          Updates: <b>Settings → About → Check for updates → Download and install</b>.
        </>
      ),
      blog: false,
      caption: "PTZ Control Web requirements",
      rows: [
        ["System", "Windows 10 or 11 (64-bit) or macOS 13.5 or newer (Apple Silicon and Intel)"],
        ["OBS Studio", "Version 33 or newer (the panel also opens directly in the browser)"],
        ["Scene-based switching and tracking", "OBS WebSocket server turned on"],
        ["Phone control", "Phone on the same network as the computer (Wi-Fi or cable)"],
        ["Cameras", "VISCA over IP (UDP/TCP), VISCA Serial, ONVIF or USB (UVC)"],
        ["Internet", "Only to download and update; camera control is local"],
      ],
    },
    news: {
      kicker: "What's new",
      title: "What changed in the latest versions.",
      items: [
        ["1.4.0", "Phone control on the same network: QR Code, joystick, presets and camera switching."],
        ["1.3.0", "Automatic tracking from the image, with click to follow. Reworked settings."],
        ["1.2.3", "USB cameras: preset and Home in short steps."],
        ["1.2.2", "Each user on the computer has their own settings."],
        ["1.2.1", "Presets start at 1 and the version shows in the footer."],
        ["1.2.0", "macOS version, released together with the Windows one."],
      ],
    },
    final: {
      kicker: "Free download",
      title: `Download ${PTZ.name}.`,
      lead: "Free, for Windows and macOS. Sign up in 10 seconds and the download unlocks right away.",
      credits: (yt) => (
        <>
          Developed by {yt}. Project created by Jonas Silva and Daniel Frizzatti. Jonas is the creator of Culto em Off, a project that shares knowledge,
          tools and solutions for audio, video, streaming and technology in churches. Daniel is a designer and developer who contributes to the development
          and experience of PTZ Control Web.
        </>
      ),
    },
    sideAlt: "Game controller moving an OBSBOT Tiny 2",
  },
  es: {
    badge: "Software gratuito · versión",
    tagline: "La cámara sigue al predicador sola. Y tú controlas el resto con un control de videojuegos.",
    desc: "Control gratuito de cámaras PTZ dentro de OBS Studio. Seguimiento automático por la imagen, control de videojuegos y desde el celular, presets con nombre y hasta 8 cámaras de red, seriales o USB. Para Windows y macOS.",
    seeNew: "Ver las novedades",
    fine: "Windows 10 y 11 · macOS 13.5+ · Gratis",
    heroAlt: "Panel de PTZ Control Web con 4 cámaras, controles de movimiento y zoom y 15 presets con nombre",
    tracking: {
      kicker: "Seguimiento automático · beta",
      title: "La cámara acompaña a quien está en el escenario.",
      lead: "PTZ Control Web mira la imagen de la cámara en OBS, encuentra a la persona y mueve la cámara para mantenerla en el cuadro. Funciona con cualquier cámara PTZ registrada, incluso las que no tienen seguimiento propio.",
      points: [
        "Haz clic en la persona para elegir a quién seguir",
        "Persona a la izquierda, al centro o a la derecha del cuadro",
        "Ritmo tranquilo, normal o rápido",
        "Sigue por el rostro en plano cerrado",
        "Tocar los controles de la cámara o un preset devuelve el control manual",
      ],
      note: "Función en beta. Requiere OBS abierto con el servidor WebSocket activado.",
      alt: "Cuadro de seguimiento de PTZ Control Web siguiendo a una persona en el escenario, con el marco verde y las opciones de posición y ritmo",
      caption: "La imagen de la cámara en esta pantalla es una ilustración.",
      img: "tracking-panel-es.webp",
    },
    gamepad: {
      kicker: "Control de videojuegos",
      title: "Opera la cámara con un control de videojuegos.",
      lead: "Conecta un control común, por USB o Bluetooth, y haz todo sin mouse: mover, hacer zoom, enfocar, llamar y guardar presets, cambiar de cámara y activar el seguimiento.",
      caption: "Qué hace cada botón del control",
      map: [
        ["Palanca izquierda", "Mueve la cámara, también en diagonal"],
        ["Palanca derecha (arriba y abajo)", "Sube y baja la velocidad (1 a 20)"],
        ["RT / LT (gatillos)", "Zoom + / Zoom −"],
        ["RB / LB", "Enfoque lejos / Enfoque cerca"],
        ["X", "Enfoque automático"],
        ["Cruceta (flechas)", "Elige un preset"],
        ["A / Y", "Llama / guarda el preset elegido"],
        ["B", "Pasa a la siguiente cámara"],
        ["L3 (clic de la palanca izquierda)", "Activa y desactiva el seguimiento automático"],
      ],
      alt: "Control de videojuegos moviendo una cámara OBSBOT Tiny 2",
    },
    phone: {
      kicker: "Control desde el celular",
      title: "El celular se convierte en control remoto.",
      lead: "Escanea el código QR en la configuración y controla las cámaras desde el celular o la tableta: joystick, zoom, presets y cambio de cámara. Funciona en la misma red que la computadora, con contraseña opcional.",
      points: [
        <>
          Actívalo en <b>Configuración → General → Acceso desde el celular</b>
        </>,
        "Elige qué muestra el celular: control y presets, solo el control o solo los presets",
        "“Generar nuevo código QR” quita el acceso a quien había escaneado el anterior",
        "El celular no llega a la configuración ni a los datos de las cámaras",
      ],
      qrAlt: "Opción de acceso desde el celular en la configuración, con el código QR, la elección de lo que muestra el celular y la contraseña opcional",
      note: "Solo en la misma red (Wi-Fi o cable): no funciona por internet. Capturas en portugués.",
      phoneAlt: "PTZ Control Web en el celular, con las cámaras, el joystick, el zoom, Home y la velocidad",
    },
    features: {
      kicker: "Funciones",
      title: "Todo lo que necesita la operación de cámaras del culto.",
      items: [
        ["Seguimiento automático (beta)", "La cámara sigue a la persona por la imagen; un clic elige a quién seguir."],
        ["Control de videojuegos", "Control común por USB o Bluetooth."],
        ["Control desde el celular", "En la misma red, escaneando un código QR."],
        ["Pan, tilt, zoom, enfoque y Home", "Con velocidad de 1 a 20."],
        ["Presets con nombre", "Clic para llamar, clic derecho para guardar, teclas 1 a 0 como atajo."],
        ["Hasta 8 cámaras", "Con indicador de cámara respondiendo."],
        ["Varios protocolos", "VISCA over IP, VISCA Serial, ONVIF y USB (UVC), como la OBSBOT Tiny 2."],
        ["Búsqueda de cámaras en la red", "Encuentra las cámaras ONVIF y completa el registro."],
        ["Integración con OBS Studio", "Cambio de cámara según la escena, indicación PGM/PVW y atajos de teclado."],
        ["Stream Deck, Ulanzi y Companion", "Plugins para Elgato Stream Deck y Ulanzi Deck (D200); Bitfocus Companion por HTTP."],
        ["Copia de seguridad y restauración", "De las cámaras, los presets y la configuración."],
        ["Actualización desde el programa", "Acerca de → Buscar actualizaciones."],
        ["A tu manera", "Portugués, inglés, español y alemán · tema claro u oscuro · diseño horizontal o vertical."],
      ],
    },
    obs: {
      kicker: "Dentro de OBS",
      title: "El panel queda al lado de tu transmisión.",
      lead: "El panel se abre en la dirección de abajo y se puede usar en tres lugares:",
      where: [
        <>
          <b>OBS Studio</b>, como panel (Paneles › Paneles de navegador personalizados…).
        </>,
        <>
          <b>Directo en el navegador</b>, abriendo la misma dirección.
        </>,
        <>
          <b>Otros programas</b> compatibles con fuente de navegador.
        </>,
      ],
      alt: "Panel vertical de PTZ Control Web en tema claro, como se ve en un panel angosto de OBS",
    },
    cameras: {
      kicker: "Cámaras",
      title: "Red, serial o USB: regístralas y opéralas.",
      lead: "Usa cámaras de red con VISCA u ONVIF, cámaras con VISCA Serial o cámaras USB, como la OBSBOT Tiny 2. La búsqueda en la red encuentra las cámaras ONVIF para que las registres con un clic.",
      alt: "Pantalla de registro de cámara con la búsqueda en la red mostrando dos cámaras encontradas",
    },
    req: {
      kicker: "Requisitos e instalación",
      title: "Instala en tres pasos.",
      steps: [
        ["Descarga el instalador de tu sistema", "Elige Windows o macOS, regístrate y descarga. El paso a paso de cada sistema aparece junto con la descarga."],
        [
          "Instala",
          "En Windows, si aparece SmartScreen: Más información › Ejecutar de todas formas. En Mac, la primera vez: Ajustes del Sistema › Privacidad y seguridad › Abrir igualmente.",
        ],
        ["Agrégalo a OBS", "El programa se inicia junto con la computadora. En OBS, agrega el panel en Paneles › Paneles de navegador personalizados…."],
      ],
      updates: (
        <>
          Actualizaciones: <b>Configuración → Acerca de → Buscar actualizaciones → Descargar e instalar</b>.
        </>
      ),
      blog: false,
      caption: "Requisitos de PTZ Control Web",
      rows: [
        ["Sistema", "Windows 10 u 11 (64 bits) o macOS 13.5 o más reciente (Apple Silicon e Intel)"],
        ["OBS Studio", "Versión 33 o más reciente (el panel también se abre directo en el navegador)"],
        ["Cambio de cámara por escena y seguimiento", "Servidor WebSocket de OBS activado"],
        ["Control desde el celular", "Celular en la misma red que la computadora (Wi-Fi o cable)"],
        ["Cámaras", "VISCA over IP (UDP/TCP), VISCA Serial, ONVIF o USB (UVC)"],
        ["Internet", "Solo para descargar y actualizar; el control de las cámaras es local"],
      ],
    },
    news: {
      kicker: "Novedades",
      title: "Lo que cambió en las últimas versiones.",
      items: [
        ["1.4.0", "Control desde el celular en la misma red: código QR, joystick, presets y cambio de cámara."],
        ["1.3.0", "Seguimiento automático por la imagen, con clic para seguir. Configuración revisada."],
        ["1.2.3", "Cámaras USB: preset y Home en pasos cortos."],
        ["1.2.2", "Cada usuario de la computadora con su propia configuración."],
        ["1.2.1", "Presets desde el 1 y versión en el pie de página."],
        ["1.2.0", "Versión para macOS, publicada junto con la de Windows."],
      ],
    },
    final: {
      kicker: "Descarga gratuita",
      title: `Descarga ${PTZ.name}.`,
      lead: "Gratis, para Windows y macOS. Te registras en 10 segundos y la descarga se libera al instante.",
      credits: (yt) => (
        <>
          Desarrollado por {yt}. Proyecto creado por Jonas Silva y Daniel Frizzatti. Jonas es el creador de Culto em Off, un proyecto dedicado a compartir
          conocimiento, herramientas y soluciones de audio, video, transmisión y tecnología en iglesias. Daniel es diseñador y desarrollador, y contribuye al
          desarrollo y la experiencia de PTZ Control Web.
        </>
      ),
    },
    sideAlt: "Control de videojuegos moviendo una OBSBOT Tiny 2",
  },
};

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

/** Página do PTZ Control Web (versão 1.4.0): rastreio, controle de videogame e pelo celular, recursos, onde usar, requisitos e download com cadastro. */
export default function PtzControlWebView({ downloadUrl, downloadUrlMac, action, registerDownload, lang = "pt" }: Props) {
  const t = T[lang];
  // onde o botão está, para o Analytics (com o idioma fora do português)
  const loc = (l: string) => (lang === "pt" ? l : `${l} (${lang})`);
  // um botão por sistema: cada um abre o cadastro e, depois, o passo a passo daquele sistema
  const download = (location: string) => (
    <div className="dl-group">
      {(["windows", "mac"] as const).map((platform) => (
        <DownloadModal
          key={platform}
          platform={platform}
          source={PTZ.id}
          productName={PTZ.name}
          downloadUrl={platform === "mac" ? downloadUrlMac : downloadUrl}
          panelUrl={PTZ_PANEL_URL}
          tutorialUrl={PTZ_TUTORIAL_URL}
          action={action}
          registerDownload={registerDownload}
          location={loc(location)}
          lang={lang}
          sideImage={{ src: `${IMG}/gamepad-obsbot.webp`, alt: t.sideAlt, width: 810, height: 1080 }}
        />
      ))}
    </div>
  );

  return (
    <>
      <header className="swp-hero ptzp-hero">
        <div className="ptzp-hero__inner">
          <div className="swp-hero__text">
            <LangSwitch lang={lang} slug={PTZ.id} />
            <p className="swp-hero__channel">
              <span aria-hidden="true" />
              {t.badge} {PTZ_VERSION}
            </p>
            <h1 className="swp-hero__title">{PTZ.name}</h1>
            <p className="swp-hero__tagline">{t.tagline}</p>
            <p className="swp-hero__desc">{t.desc}</p>
            <div className="swp-hero__actions">
              {download("topo")}
              <a className="swp-hero__link" href="#rastreio">
                {t.seeNew}
              </a>
            </div>
            <p className="ptzp-hero__fine">{t.fine}</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--wide">
            <Image src={`${IMG}/horizontal-pt.webp`} alt={t.heroAlt} width={1600} height={543} priority sizes="(max-width: 1240px) 100vw, 1200px" />
          </figure>
        </div>
      </header>

      {/* destaque 1: rastreio automático (novo na 1.3) */}
      <section id="rastreio" className="swp-section" aria-labelledby="rastreio-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">{t.tracking.kicker}</p>
            <h2 id="rastreio-title" className="swp-title">
              {t.tracking.title}
            </h2>
            <p className="swp-lead">{t.tracking.lead}</p>
            <ul className="ptzp-list">
              {t.tracking.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="ptzp-note">{t.tracking.note}</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--tall">
            <Image src={`${IMG}/${t.tracking.img}`} alt={t.tracking.alt} width={1248} height={1338} sizes="(max-width: 900px) 80vw, 420px" />
            <figcaption className="ptzp-caption">{t.tracking.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* destaque 2: controle de videogame, com o mapa dos botões */}
      <section id="controle" className="swp-section swp-section--alt" aria-labelledby="gamepad-title">
        <div className="swp-section__inner ptzp-split ptzp-split--reverse">
          <div>
            <p className="swp-kicker">{t.gamepad.kicker}</p>
            <h2 id="gamepad-title" className="swp-title">
              {t.gamepad.title}
            </h2>
            <p className="swp-lead">{t.gamepad.lead}</p>
            <table className="ptzp-table ptzp-table--map">
              <caption className="sr-only">{t.gamepad.caption}</caption>
              <tbody>
                {t.gamepad.map.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="ptzp-shot ptzp-shot--photo">
            <Image src={`${IMG}/gamepad-obsbot.webp`} alt={t.gamepad.alt} width={810} height={1080} sizes="(max-width: 900px) 80vw, 420px" />
          </figure>
        </div>
      </section>

      {/* novo na 1.4: controle pelo celular */}
      <section id="celular" className="swp-section" aria-labelledby="celular-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">{t.phone.kicker}</p>
            <h2 id="celular-title" className="swp-title">
              {t.phone.title}
            </h2>
            <p className="swp-lead">{t.phone.lead}</p>
            <ul className="ptzp-list">
              {t.phone.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
            <figure className="ptzp-shot ptzp-shot--qr">
              <Image src={`${IMG}/celular-qr-pt.webp`} alt={t.phone.qrAlt} width={1444} height={560} sizes="(max-width: 900px) 92vw, 560px" />
            </figure>
            <p className="ptzp-note">{t.phone.note}</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--phone">
            <Image src={`${IMG}/celular-pt.webp`} alt={t.phone.phoneAlt} width={725} height={1568} sizes="(max-width: 900px) 60vw, 300px" />
          </figure>
        </div>
      </section>

      <section id="recursos" className="swp-section swp-section--alt" aria-labelledby="recursos-title">
        <div className="swp-section__inner">
          <p className="swp-kicker">{t.features.kicker}</p>
          <h2 id="recursos-title" className="swp-title">
            {t.features.title}
          </h2>
          <ul className="swp-features">
            {t.features.items.map(([title, text], i) => (
              <li key={title} className="swp-feature" data-reveal data-glow style={{ "--i": i % 3 } as React.CSSProperties}>
                <span className="swp-feature__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={FEATURE_ICONS[i]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="swp-section" aria-labelledby="obs-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">{t.obs.kicker}</p>
            <h2 id="obs-title" className="swp-title">
              {t.obs.title}
            </h2>
            <p className="swp-lead">{t.obs.lead}</p>
            <p className="ptzp-url">
              <code>{PTZ_PANEL_URL}</code>
            </p>
            <ul className="ptzp-list">
              {t.obs.where.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
          <figure className="ptzp-shot ptzp-shot--tall">
            <Image src={`${IMG}/vertical-pt.webp`} alt={t.obs.alt} width={700} height={1172} sizes="(max-width: 900px) 80vw, 420px" />
          </figure>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="cameras-title">
        <div className="swp-section__inner ptzp-split ptzp-split--reverse">
          <div>
            <p className="swp-kicker">{t.cameras.kicker}</p>
            <h2 id="cameras-title" className="swp-title">
              {t.cameras.title}
            </h2>
            <p className="swp-lead">{t.cameras.lead}</p>
          </div>
          <figure className="ptzp-shot">
            <Image src={`${IMG}/cameras-pt.webp`} alt={t.cameras.alt} width={1200} height={1275} sizes="(max-width: 900px) 92vw, 520px" />
          </figure>
        </div>
      </section>

      <section className="swp-section" aria-labelledby="req-title">
        <div className="swp-section__inner ptzp-req">
          <div>
            <p className="swp-kicker">{t.req.kicker}</p>
            <h2 id="req-title" className="swp-title">
              {t.req.title}
            </h2>
            <ol className="swp-steps ptzp-steps">
              {t.req.steps.map(([h, p], i) => (
                <li key={h}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <p className="ptzp-note">{t.req.updates}</p>
            {/* o passo a passo do blog só existe em português */}
            {t.req.blog && (
              <p className="ptzp-note">
                Passo a passo completo, com imagens:{" "}
                <Link href="/blog/controlar-camera-ptz-obs-studio">como controlar câmeras PTZ no OBS Studio com o PTZ Control Web</Link>.
              </p>
            )}
          </div>
          <table className="ptzp-table">
            <caption className="sr-only">{t.req.caption}</caption>
            <tbody>
              {t.req.rows.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="novidades-title">
        <div className="swp-section__inner">
          <p className="swp-kicker">{t.news.kicker}</p>
          <h2 id="novidades-title" className="swp-title">
            {t.news.title}
          </h2>
          <dl className="ptzp-changelog">
            {t.news.items.map(([v, text]) => (
              <div key={v}>
                <dt>v{v}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="download" className="swp-section swp-download" aria-labelledby="download-title">
        <div className="swp-section__inner ptzp-final">
          <p className="swp-kicker">{t.final.kicker}</p>
          <h2 id="download-title" className="swp-title">
            {t.final.title}
          </h2>
          <p className="swp-lead">{t.final.lead}</p>
          <div className="ptzp-final__cta">{download("rodapé")}</div>
          <p className="ptzp-credits">
            {t.final.credits(
              <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                Culto em Off
              </a>,
            )}
          </p>
        </div>
      </section>
    </>
  );
}
