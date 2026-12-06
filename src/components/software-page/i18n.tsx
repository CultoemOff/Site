import type { ReactNode } from "react";

/**
 * Idiomas das páginas de download dos softwares (PTZ Control Web e Church Lower Thirds).
 * Português em /softwares/…, inglês em /en/softwares/… e espanhol em /es/softwares/… (pedido do Jonas em 06/12/2026).
 */
export type Lang = "pt" | "en" | "es";
export const LANGS: Lang[] = ["pt", "en", "es"];

/** endereço da página de um software em cada idioma */
export const softwarePath = (lang: Lang, slug: string) => (lang === "pt" ? `/softwares/${slug}` : `/${lang}/softwares/${slug}`);

/** atributo lang do HTML e hreflang */
export const HTML_LANG: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" };

/** links alternativos (hreflang) de uma página de software, para o metadata */
export const softwareAlternates = (lang: Lang, slug: string) => ({
  canonical: softwarePath(lang, slug),
  languages: {
    "pt-BR": softwarePath("pt", slug),
    en: softwarePath("en", slug),
    es: softwarePath("es", slug),
    "x-default": softwarePath("pt", slug),
  },
});

/** textos do popup de download (cadastro e passo a passo) */
type DlText = {
  download: (os: string) => string;
  close: string;
  kicker: string;
  title: (product: string, os: string) => string;
  text: string;
  name: string;
  email: string;
  church: string;
  optional: string;
  country: string;
  state: string;
  sending: string;
  submit: string;
  notice: string;
  seeThe: string;
  privacy: string;
  fail: string;
  errors: { name: string; email: string; church: string; country: string; state: string };
  unlocked: (os: string) => string;
  copy: string;
  copied: string;
  tutorial: string;
  tutorialSoon: string;
  macReq: string;
  macWhyTitle: string;
  macWhy: string;
  /** passo a passo padrão (PTZ Control Web) */
  ptzSteps: {
    mac: [ReactNode, ReactNode, ReactNode];
    windows: ReactNode;
    obs: (name: ReactNode) => ReactNode;
    doneMac: ReactNode;
    doneWin: ReactNode;
  };
};

export const DL: Record<Lang, DlText> = {
  pt: {
    download: (os) => `Baixar para ${os}`,
    close: "Fechar",
    kicker: "Download gratuito",
    title: (p, os) => `Cadastre-se para baixar o ${p} para ${os}`,
    text: "Leva 10 segundos. O download é liberado na hora.",
    name: "Nome",
    email: "E-mail",
    church: "Igreja",
    optional: "(opcional)",
    country: "País",
    state: "UF",
    sending: "Liberando...",
    submit: "Liberar download",
    notice: "Ao baixar, você aceita receber novidades e conteúdos do Culto em Off por e-mail. Você pode sair da lista a qualquer momento.",
    seeThe: "Veja a",
    privacy: "Política de privacidade",
    fail: "Não foi possível concluir agora. Tente de novo em instantes.",
    errors: { name: "Informe seu nome.", email: "Informe um e-mail válido.", church: "Use até 120 caracteres.", country: "Escolha o país.", state: "Escolha o estado." },
    unlocked: (os) => `Download liberado para ${os}!`,
    copy: "Copiar",
    copied: "Copiado!",
    tutorial: "Assistir ao vídeo tutorial",
    tutorialSoon: "Vídeo tutorial em breve",
    macReq: "macOS 13.5 ou mais novo · Mac com Apple Silicon (M1, M2, M3, M4…) ou Intel",
    macWhyTitle: "Por que aparece o aviso?",
    macWhy:
      "O macOS mostra esse aviso para instaladores sem a assinatura paga da Apple (Developer ID). Não significa que o arquivo tenha problema: ele é publicado pelo Culto em Off no GitHub, e o aviso aparece só na primeira instalação.",
    ptzSteps: {
      mac: [
        <>
          <b>Dê dois cliques no arquivo baixado</b> (<code>PTZ-Control-Web-macOS.pkg</code>). Na primeira vez, o macOS avisa que não conseguiu
          verificar o arquivo: clique em <b>Concluído</b> (não em Mover para o Lixo).
        </>,
        <>
          Abra <b>Ajustes do Sistema › Privacidade e Segurança</b>, role até o fim e clique em <b>Abrir Mesmo Assim</b> ao lado do nome do
          instalador. Confirme com a sua senha ou o Touch ID.
        </>,
        <>
          <b>Siga as telas do instalador</b> (ele pede a senha de administrador do Mac). O app fica na pasta Aplicativos, abre o painel no
          navegador e passa a iniciar junto com o Mac.
        </>,
      ],
      windows: (
        <>
          <b>Abra o arquivo baixado</b> (<code>PTZ-Control-Web-Setup.exe</code>) e instale o programa. Se o Windows mostrar o SmartScreen, clique
          em <b>Mais informações</b> › <b>Executar assim mesmo</b>. A pasta de plugins do OBS sugerida serve para a maioria das instalações.
        </>
      ),
      obs: (name) => (
        <>
          <b>No OBS Studio 33 ou mais novo</b>, abra <b>Painéis › Painéis personalizáveis com URL…</b>, dê o nome {name} e cole este endereço:
        </>
      ),
      doneMac: (
        <>
          <b>Reinicie o OBS uma vez</b> para carregar as teclas de atalho do PTZ Control Web. Pronto: o painel aparece dentro do OBS.
        </>
      ),
      doneWin: (
        <>
          <b>Pronto:</b> o programa inicia com o Windows e o painel aparece dentro do OBS.
        </>
      ),
    },
  },
  en: {
    download: (os) => `Download for ${os}`,
    close: "Close",
    kicker: "Free download",
    title: (p, os) => `Sign up to download ${p} for ${os}`,
    text: "It takes 10 seconds. The download unlocks right away.",
    name: "Name",
    email: "Email",
    church: "Church",
    optional: "(optional)",
    country: "Country",
    state: "State",
    sending: "Unlocking...",
    submit: "Unlock download",
    notice: "By downloading, you agree to receive news and content from Culto em Off by email. You can unsubscribe at any time.",
    seeThe: "See the",
    privacy: "Privacy policy (in Portuguese)",
    fail: "We couldn't finish right now. Please try again in a moment.",
    errors: { name: "Enter your name.", email: "Enter a valid email.", church: "Use up to 120 characters.", country: "Choose your country.", state: "Choose your state." },
    unlocked: (os) => `Download unlocked for ${os}!`,
    copy: "Copy",
    copied: "Copied!",
    tutorial: "Watch the video tutorial (in Portuguese)",
    tutorialSoon: "Video tutorial coming soon",
    macReq: "macOS 13.5 or newer · Mac with Apple Silicon (M1, M2, M3, M4…) or Intel",
    macWhyTitle: "Why does the warning appear?",
    macWhy:
      "macOS shows this warning for installers without Apple's paid signature (Developer ID). It doesn't mean the file has a problem: it is published by Culto em Off on GitHub, and the warning only appears on the first install.",
    ptzSteps: {
      mac: [
        <>
          <b>Double-click the downloaded file</b> (<code>PTZ-Control-Web-macOS.pkg</code>). The first time, macOS says it couldn’t verify the
          file: click <b>Done</b> (not Move to Trash).
        </>,
        <>
          Open <b>System Settings › Privacy &amp; Security</b>, scroll to the bottom and click <b>Open Anyway</b> next to the installer name.
          Confirm with your password or Touch ID.
        </>,
        <>
          <b>Follow the installer screens</b> (it asks for the Mac administrator password). The app goes into the Applications folder, opens the
          panel in the browser and starts with the Mac from then on.
        </>,
      ],
      windows: (
        <>
          <b>Open the downloaded file</b> (<code>PTZ-Control-Web-Setup.exe</code>) and install the program. If Windows shows SmartScreen, click{" "}
          <b>More info</b> › <b>Run anyway</b>. The suggested OBS plugins folder works for most installations.
        </>
      ),
      obs: (name) => (
        <>
          <b>In OBS Studio 33 or newer</b>, open <b>Docks › Custom Browser Docks…</b>, name it {name} and paste this address:
        </>
      ),
      doneMac: (
        <>
          <b>Restart OBS once</b> to load the PTZ Control Web hotkeys. Done: the panel shows up inside OBS.
        </>
      ),
      doneWin: (
        <>
          <b>Done:</b> the program starts with Windows and the panel shows up inside OBS.
        </>
      ),
    },
  },
  es: {
    download: (os) => `Descargar para ${os}`,
    close: "Cerrar",
    kicker: "Descarga gratuita",
    title: (p, os) => `Regístrate para descargar ${p} para ${os}`,
    text: "Toma 10 segundos. La descarga se libera al instante.",
    name: "Nombre",
    email: "Correo electrónico",
    church: "Iglesia",
    optional: "(opcional)",
    country: "País",
    state: "Estado",
    sending: "Liberando...",
    submit: "Liberar descarga",
    notice: "Al descargar, aceptas recibir novedades y contenidos de Culto em Off por correo electrónico. Puedes darte de baja cuando quieras.",
    seeThe: "Consulta la",
    privacy: "Política de privacidad (en portugués)",
    fail: "No fue posible completar ahora. Inténtalo de nuevo en unos instantes.",
    errors: { name: "Escribe tu nombre.", email: "Escribe un correo válido.", church: "Usa hasta 120 caracteres.", country: "Elige tu país.", state: "Elige el estado." },
    unlocked: (os) => `¡Descarga liberada para ${os}!`,
    copy: "Copiar",
    copied: "¡Copiado!",
    tutorial: "Ver el video tutorial (en portugués)",
    tutorialSoon: "Video tutorial próximamente",
    macReq: "macOS 13.5 o más reciente · Mac con Apple Silicon (M1, M2, M3, M4…) o Intel",
    macWhyTitle: "¿Por qué aparece el aviso?",
    macWhy:
      "macOS muestra este aviso en instaladores sin la firma de pago de Apple (Developer ID). No significa que el archivo tenga un problema: lo publica Culto em Off en GitHub, y el aviso solo aparece en la primera instalación.",
    ptzSteps: {
      mac: [
        <>
          <b>Haz doble clic en el archivo descargado</b> (<code>PTZ-Control-Web-macOS.pkg</code>). La primera vez, macOS avisa que no pudo
          verificar el archivo: haz clic en <b>OK</b> (no en Trasladar a la papelera).
        </>,
        <>
          Abre <b>Ajustes del Sistema › Privacidad y seguridad</b>, baja hasta el final y haz clic en <b>Abrir igualmente</b> junto al nombre del
          instalador. Confirma con tu contraseña o Touch ID.
        </>,
        <>
          <b>Sigue las pantallas del instalador</b> (pide la contraseña de administrador del Mac). La app queda en la carpeta Aplicaciones, abre el
          panel en el navegador y empieza a iniciarse junto con el Mac.
        </>,
      ],
      windows: (
        <>
          <b>Abre el archivo descargado</b> (<code>PTZ-Control-Web-Setup.exe</code>) e instala el programa. Si Windows muestra SmartScreen, haz
          clic en <b>Más información</b> › <b>Ejecutar de todas formas</b>. La carpeta de plugins de OBS sugerida sirve para la mayoría de las
          instalaciones.
        </>
      ),
      obs: (name) => (
        <>
          <b>En OBS Studio 33 o más reciente</b>, abre <b>Paneles › Paneles de navegador personalizados…</b>, ponle el nombre {name} y pega esta
          dirección:
        </>
      ),
      doneMac: (
        <>
          <b>Reinicia OBS una vez</b> para cargar los atajos de teclado de PTZ Control Web. Listo: el panel aparece dentro de OBS.
        </>
      ),
      doneWin: (
        <>
          <b>Listo:</b> el programa se inicia con Windows y el panel aparece dentro de OBS.
        </>
      ),
    },
  },
};
