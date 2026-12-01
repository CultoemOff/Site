import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import SalesJsonLd from "@/components/sales/SalesJsonLd";
import CultoAoVivoView from "@/components/sales/cav/CultoAoVivoView";
import { SALES_PAGES } from "@/config/salesPages";
import { getCourses, getSiteSettings } from "@/lib/cms";

// Rascunho do layout novo da página da Culto ao Vivo (01/12/2026): fora do Google e do sitemap até o Jonas aprovar.
// Depois de aprovado, a página oficial (/formacoes/culto-ao-vivo-com-excelencia) passa a usar CultoAoVivoView.
export const revalidate = 3600;

const SLUG = "culto-ao-vivo-com-excelencia";

export async function generateMetadata(): Promise<Metadata> {
  const seo = SALES_PAGES[SLUG]?.seo;
  return {
    title: { absolute: `${seo?.title ?? "Culto ao Vivo com Excelência"} (rascunho)` },
    description: seo?.description,
    robots: { index: false, follow: false },
  };
}

export default async function CultoAoVivoV2() {
  const page = SALES_PAGES[SLUG];
  const [courses, settings] = await Promise.all([getCourses(), getSiteSettings()]);
  const course = courses.find((c) => c.id === SLUG);
  if (!page?.v2 || !course) notFound();
  return (
    <>
      <SalesJsonLd course={course} page={page} slug={SLUG} faq={page.v2.faq} v2 />
      <main id="conteudo" tabIndex={-1} className="cav-main">
        <CultoAoVivoView course={course} page={page} />
      </main>
      <Footer settings={settings} minimal />
    </>
  );
}
