import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import ComboV2View from "@/components/sales/combo2/ComboV2View";
import { COMBO } from "@/config/courses";
import { SALES_PAGES } from "@/config/salesPages";
import { getCourses, getSiteSettings } from "@/lib/cms";

// Página nova do combo (01/12/2026): fora do Google e do sitemap (é para anúncios); a faixa amarela do site leva a ela.
// Depois de aprovada, a página oficial (/formacoes/combo-culto-ao-vivo-e-redes) passa a usar ComboV2View.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Combo: OBS Studio para Igrejas + Redes para Igrejas" },
  description: "Os dois cursos juntos: a live do culto no OBS Studio e a rede que segura a live (Wi-Fi, NDI e câmeras PTZ).",
  robots: { index: false, follow: false },
};

export default async function ComboV2Page() {
  const combo = COMBO;
  if (!combo) notFound();
  const [courses, settings] = await Promise.all([getCourses(), getSiteSettings()]);
  const mainCourse = courses.find((c) => c.id === combo.main);
  const bumpCourse = courses.find((c) => c.id === combo.bump);
  const mainPage = SALES_PAGES[combo.main];
  const bumpPage = SALES_PAGES[combo.bump];
  if (!mainCourse || !bumpCourse || !mainPage || !bumpPage) notFound();
  return (
    <>
      <main id="conteudo" tabIndex={-1} className="cav-main">
        <ComboV2View main={{ course: mainCourse, page: mainPage }} bump={{ course: bumpCourse, page: bumpPage }} />
      </main>
      <Footer settings={settings} minimal />
    </>
  );
}
