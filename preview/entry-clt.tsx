import { createRoot } from "react-dom/client";
import "../src/app/(frontend)/globals.css";
import "../src/components/fx/fx.css";
import ViewportFx from "../src/components/fx/ViewportFx";
import Footer from "../src/components/layout/Footer";
import Navbar from "../src/components/layout/Navbar";
import ChurchLowerThirdsView from "../src/components/software-page/ChurchLowerThirdsView";
import { SOFTWARE } from "../src/config/software";
import { DEFAULT_SETTINGS } from "../src/config/site";
import { validateDownloadLead, type DownloadLeadInput } from "../src/lib/leads";

// Prévia: o cadastro não é salvo (sem servidor); só valida o formato e libera o link.
async function mockAction(input: DownloadLeadInput) {
  await new Promise((r) => setTimeout(r, 500));
  const errors = validateDownloadLead(input);
  return Object.keys(errors).length ? { ok: false as const, errors } : { ok: true as const, lead: { id: "prev", token: "token-de-teste-da-previa-0000" } };
}
// Prévia: registra o download só no console (no site, grava no cadastro)
async function mockRegister(input: { id: string; token: string; software: string; platform: "windows" | "mac" }) {
  (window as unknown as { __downloads: unknown[] }).__downloads = [...((window as unknown as { __downloads?: unknown[] }).__downloads ?? []), input];
  return { ok: true };
}

document.documentElement.classList.add("js-reveal");
createRoot(document.getElementById("root")!).render(
  <>
    <Navbar />
    <main id="conteudo" tabIndex={-1}>
      <ChurchLowerThirdsView downloadUrl={SOFTWARE.find((s) => s.id === "church-lower-thirds")!.downloadUrl} downloadUrlMac={SOFTWARE.find((s) => s.id === "church-lower-thirds")!.downloadUrlMac ?? ""} action={mockAction} registerDownload={mockRegister}  lang={(new URLSearchParams(location.search).get("lang") as "pt" | "en" | "es") ?? "pt"} />
    </main>
    <Footer settings={DEFAULT_SETTINGS} />
    <ViewportFx />
  </>,
);
