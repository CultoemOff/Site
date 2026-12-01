import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import SalesJsonLd from "@/components/sales/SalesJsonLd";
import RedesView from "@/components/sales/cav/RedesView";
import { SALES_PAGES } from "@/config/salesPages";
import { getCourses, getSiteSettings } from "@/lib/cms";

// Rascunho do layout novo da página da Redes para Igrejas (01/12/2026): fora do Google e do sitemap até o Jonas aprovar.
// Depois de aprovado, a página oficial (/formacoes/redes-para-igrejas) passa a usar RedesView.
export const revalidate = 3600;

const SLUG = "redes-para-igrejas";

export async function generateMetadata(): Promise<Metadata> {
  const seo = SALES_PAGES[SLUG]?.seo;
  return {
    title: { absolute: `${seo?.title ?? "Redes para Igrejas"} (rascunho)` },
    description: seo?.description,
    robots: { index: false, follow: false },
  };
}

export default async function RedesV2() {
  const page = SALES_PAGES[SLUG];
  const [courses, settings] = await Promise.all([getCourses(), getSiteSettings()]);
  const course = courses.find((c) => c.id === SLUG);
  if (!page?.v2 || !course) notFound();
  return (
    <>
      <SalesJsonLd course={course} page={page} slug={SLUG} faq={page.v2.faq} v2 />
      <main id="conteudo" tabIndex={-1} className="cav-main">
        <RedesView course={course} page={page} />
      </main>
      <Footer settings={settings} minimal />
    </>
  );
}
