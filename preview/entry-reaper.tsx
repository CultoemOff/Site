import { createRoot } from "react-dom/client";
import "../src/app/(frontend)/globals.css";
import "../src/components/fx/fx.css";
import ReaperPageView from "../src/components/sales/ReaperPageView";

// Prévia da página do curso de Reaper fora do Next.
createRoot(document.getElementById("root")!).render(
  <main id="conteudo">
    <ReaperPageView />
  </main>,
);
