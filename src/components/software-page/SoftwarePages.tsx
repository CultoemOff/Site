import type { Metadata } from "next";
import ViewportFx from "@/components/fx/ViewportFx";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ComboExitPopup from "@/components/sales/ComboExitPopup";
import { SOFTWARE } from "@/config/software";
import { getCourses, getSiteSettings } from "@/lib/cms";
import { registerDownload, submitDownloadLead } from "@/lib/leadActions";
import { JsonLd, SITE_URL } from "@/lib/seo";
import ChurchLowerThirdsView, { CLT_VERSION } from "./ChurchLowerThirdsView";
import PtzControlWebView, { PTZ_VERSION } from "./PtzControlWebView";
import { softwareAlternates, softwarePath, type Lang } from "./i18n";

/**
 * Páginas de download dos softwares em português (/softwares/…), inglês (/en/softwares/…) e espanhol (/es/softwares/…).
 * Menu e rodapé do site continuam em português (escolha do Jonas em 06/12/2026).
 */

const PTZ = SOFTWARE.find((s) => s.id === "ptz-control-web")!;
const CLT = SOFTWARE.find((s) => s.id === "church-lower-thirds")!;

const META: Record<"ptz" | "clt", Record<Lang, { title: string; description: string; jsonDesc: string }>> = {
  ptz: {
    pt: {
      title: "PTZ Control Web: controle gratuito de câmeras PTZ pelo navegador e no OBS Studio",
      description:
        "Controle gratuito de até 8 câmeras PTZ dentro do OBS Studio: rastreio automático da pessoa pela imagem, controle de videogame e pelo celular, presets com nome. VISCA, ONVIF, USB (OBSBOT Tiny 2), Stream Deck e Ulanzi. Para Windows e macOS.",
      jsonDesc: PTZ.description,
    },
    en: {
      title: "PTZ Control Web: free PTZ camera control for churches in OBS Studio",
      description:
        "Free control of up to 8 PTZ cameras inside OBS Studio: automatic person tracking from the image, game controller and phone control, named presets. VISCA, ONVIF, USB (OBSBOT Tiny 2), Stream Deck and Ulanzi. For Windows and macOS.",
      jsonDesc:
        "Free PTZ camera control inside OBS Studio. Automatic tracking from the video image, game controller and phone control, named presets and up to 8 network, serial or USB cameras.",
    },
    es: {
      title: "PTZ Control Web: control gratuito de cámaras PTZ para iglesias en OBS Studio",
      description:
        "Control gratuito de hasta 8 cámaras PTZ dentro de OBS Studio: seguimiento automático de la persona por la imagen, control de videojuegos y desde el celular, presets con nombre. VISCA, ONVIF, USB (OBSBOT Tiny 2), Stream Deck y Ulanzi. Para Windows y macOS.",
      jsonDesc:
        "Control gratuito de cámaras PTZ dentro de OBS Studio. Seguimiento automático por la imagen, control de videojuegos y desde el celular, presets con nombre y hasta 8 cámaras de red, seriales o USB.",
    },
  },
  clt: {
    pt: {
      title: "Church Lower Thirds: lower thirds gratuitos para igrejas no OBS Studio",
      description:
        "Nomes, ofertas com QR Code de PIX, avisos, agenda, redes sociais e contagem regressiva na transmissão do culto. 25 modelos, painel dentro do OBS e controle com prévia ao vivo. Gratuito, para Windows e macOS.",
      jsonDesc: CLT.description,
    },
    en: {
      title: "Church Lower Thirds: free lower thirds for churches in OBS Studio",
      description:
        "Names, offerings with a payment QR Code, announcements, schedule, social media and countdown on your service stream. 25 templates, a panel inside OBS and a control with live preview. Free, for Windows and macOS.",
      jsonDesc: "Free lower thirds for church live streams in OBS Studio: names, offerings, announcements, schedule, social media and countdown.",
    },
    es: {
      title: "Church Lower Thirds: lower thirds gratuitos para iglesias en OBS Studio",
      description:
        "Nombres, ofrendas con código QR de pago, avisos, agenda, redes sociales y cuenta regresiva en la transmisión del culto. 25 plantillas, panel dentro de OBS y control con vista previa en vivo. Gratis, para Windows y macOS.",
      jsonDesc: "Lower thirds gratuitos para transmisiones de iglesias en OBS Studio: nombres, ofrendas, avisos, agenda, redes sociales y cuenta regresiva.",
    },
  },
};

export function softwareMetadata(kind: "ptz" | "clt", lang: Lang): Metadata {
  const m = META[kind][lang];
  const slug = kind === "ptz" ? PTZ.id : CLT.id;
  return {
    title: m.title,
    description: m.description,
    alternates: softwareAlternates(lang, slug),
  };
}

export async function SoftwarePage({ kind, lang }: { kind: "ptz" | "clt"; lang: Lang }) {
  const [settings, courses] = await Promise.all([getSiteSettings(), getCourses()]);
  const sw = kind === "ptz" ? PTZ : CLT;
  const m = META[kind][lang];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: sw.name,
          applicationCategory: "MultimediaApplication",
          operatingSystem: kind === "ptz" ? "Windows 10, Windows 11, macOS 13.5" : "Windows 10, Windows 11, macOS",
          softwareVersion: kind === "ptz" ? PTZ_VERSION : CLT_VERSION,
          inLanguage: lang === "pt" ? "pt-BR" : lang,
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description: m.jsonDesc,
          url: `${SITE_URL}${softwarePath(lang, sw.id)}`,
          publisher: { "@type": "Organization", name: "Culto em Off", url: SITE_URL },
        }}
      />
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        {kind === "ptz" ? (
          <PtzControlWebView downloadUrl={PTZ.downloadUrl} downloadUrlMac={PTZ.downloadUrlMac ?? ""} action={submitDownloadLead} registerDownload={registerDownload} lang={lang} />
        ) : (
          <ChurchLowerThirdsView downloadUrl={CLT.downloadUrl} downloadUrlMac={CLT.downloadUrlMac ?? ""} action={submitDownloadLead} registerDownload={registerDownload} lang={lang} />
        )}
      </main>
      <Footer settings={settings} />
      <ViewportFx />
      {/* o aviso de saída oferece os cursos (em português): só na página em português */}
      {lang === "pt" && <ComboExitPopup courses={courses} location={`popup de saída (${sw.id})`} />}
    </>
  );
}
