import type { Metadata } from "next";
import ViewportFx from "@/components/fx/ViewportFx";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import PtzControlWebView, { PTZ_VERSION } from "@/components/software-page/PtzControlWebView";
import { SOFTWARE } from "@/config/software";
import ComboExitPopup from "@/components/sales/ComboExitPopup";
import { getCourses, getSiteSettings } from "@/lib/cms";
import { JsonLd, SITE_URL } from "@/lib/seo";
import { registerDownload, submitDownloadLead } from "@/lib/leadActions";

export const revalidate = 3600;

const PTZ = SOFTWARE.find((s) => s.id === "ptz-control-web")!;

export const metadata: Metadata = {
  title: "PTZ Control Web: controle gratuito de câmeras PTZ pelo navegador e no OBS Studio",
  description:
    "Controle gratuito de até 8 câmeras PTZ dentro do OBS Studio: rastreio automático da pessoa pela imagem, controle de videogame e pelo celular, presets com nome. VISCA, ONVIF, USB (OBSBOT Tiny 2), Stream Deck e Ulanzi. Para Windows e macOS.",
  alternates: { canonical: "/softwares/ptz-control-web" },
};

export default async function PtzControlWebPage() {
  const [settings, courses] = await Promise.all([getSiteSettings(), getCourses()]);
  // link fixo do instalador mais recente (o campo antigo do painel não é mais usado)
  const downloadUrl = PTZ.downloadUrl;
  const downloadUrlMac = PTZ.downloadUrlMac ?? "";
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: PTZ.name,
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Windows 10, Windows 11, macOS 13.5",
          softwareVersion: PTZ_VERSION,
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
          description: PTZ.description,
          url: `${SITE_URL}/softwares/ptz-control-web`,
          publisher: { "@type": "Organization", name: "Culto em Off", url: SITE_URL },
        }}
      />
      <Navbar />
      <main id="conteudo" tabIndex={-1}>
        <PtzControlWebView downloadUrl={downloadUrl} downloadUrlMac={downloadUrlMac} action={submitDownloadLead} registerDownload={registerDownload} />
      </main>
      <Footer settings={settings} />
      <ViewportFx />
      <ComboExitPopup courses={courses} location="popup de saída (ptz-control-web)" />
    </>
  );
}
