import { createRoot } from "react-dom/client";
import "../src/app/(frontend)/globals.css";
import { trackClick } from "../src/components/analytics/track";
import Footer from "../src/components/layout/Footer";
import CultoAoVivoView from "../src/components/sales/cav/CultoAoVivoView";
import { COURSES } from "../src/config/courses";
import { SALES_PAGES } from "../src/config/salesPages";
import { DEFAULT_SETTINGS } from "../src/config/site";

// Prévia do layout novo da página da Culto ao Vivo (rascunho v2) fora do Next.
const course = COURSES.find((c) => c.id === "culto-ao-vivo-com-excelencia")!;
document.addEventListener("click", trackClick, { capture: true });
createRoot(document.getElementById("root")!).render(
  <>
    <main id="conteudo" tabIndex={-1} className="cav-main">
      <CultoAoVivoView course={course} page={SALES_PAGES[course.id]} />
    </main>
    <Footer settings={DEFAULT_SETTINGS} minimal />
  </>,
);
