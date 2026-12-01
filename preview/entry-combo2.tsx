import { createRoot } from "react-dom/client";
import "../src/app/(frontend)/globals.css";
import { trackClick } from "../src/components/analytics/track";
import Footer from "../src/components/layout/Footer";
import ComboV2View from "../src/components/sales/combo2/ComboV2View";
import { COURSES } from "../src/config/courses";
import { SALES_PAGES } from "../src/config/salesPages";
import { DEFAULT_SETTINGS } from "../src/config/site";

// Prévia da página nova do combo fora do Next.
const main = COURSES.find((c) => c.id === "culto-ao-vivo-com-excelencia")!;
const bump = COURSES.find((c) => c.id === "redes-para-igrejas")!;
document.addEventListener("click", trackClick, { capture: true });
createRoot(document.getElementById("root")!).render(
  <>
    <main id="conteudo" tabIndex={-1} className="cav-main">
      <ComboV2View main={{ course: main, page: SALES_PAGES[main.id] }} bump={{ course: bump, page: SALES_PAGES[bump.id] }} />
    </main>
    <Footer settings={DEFAULT_SETTINGS} minimal />
  </>,
);
