import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ViewportFx from "@/components/fx/ViewportFx";
import Footer from "@/components/layout/Footer";
import SalesJsonLd from "@/components/sales/SalesJsonLd";
import SalesPageView from "@/components/sales/SalesPageView";
import CultoAoVivoView from "@/components/sales/cav/CultoAoVivoView";
import RedesView from "@/components/sales/cav/RedesView";
import { isListed } from "@/config/courses";
import { SALES_PAGES } from "@/config/salesPages";
import { getCourses, getSiteSettings } from "@/lib/cms";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(SALES_PAGES).map((slug) => ({ slug }));
}

async function load(slug: string) {
  const page = SALES_PAGES[slug];
  if (!page) return null;
  const course = (await getCourses()).find((c) => c.id === slug);
  return course ? { page, course } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) return {};
  const seo = data.page.seo;
  return {
    title: seo?.title ?? `${data.course.title} — formação online`,
    description: seo?.description ?? data.page.subheadline,
    ...(seo?.keywords ? { keywords: seo.keywords } : {}),
    alternates: { canonical: `/formacoes/${slug}` },
    ...(data.page.ogImage ? { openGraph: { images: [{ url: data.page.ogImage, width: 1200, height: 630, alt: data.course.title }] } } : {}),
    // formação fora da lista: abre pelo link direto, mas não aparece no Google até ser liberada
    ...(isListed(data.course) ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Página de venda de uma formação (conteúdo em src/config/salesPages.ts). */
export default async function CourseSalesPage({ params }: Props) {
  const { slug } = await params;
  const [data, settings] = await Promise.all([load(slug), getSiteSettings()]);
  if (!data) notFound();
  const { course, page } = data;
  // layout novo (v2): Culto ao Vivo (OBS Studio para Igrejas) e Redes, oficiais desde 01/12/2026
  const V2 = page.v2 ? (slug === "redes-para-igrejas" ? RedesView : slug === "culto-ao-vivo-com-excelencia" ? CultoAoVivoView : null) : null;
  if (V2) {
    return (
      <>
        <SalesJsonLd course={course} page={page} slug={slug} faq={page.v2!.faq} v2 />
        <main id="conteudo" tabIndex={-1} className="cav-main">
          <V2 course={course} page={page} />
        </main>
        <Footer settings={settings} minimal />
      </>
    );
  }
  return (
    <>
      <SalesJsonLd course={course} page={page} slug={slug} />
      {/* página de venda sem o menu do site: menos saídas antes da oferta (a marca aparece no topo, sem link) */}
      <main id="conteudo" tabIndex={-1} className="sp-main">
        <SalesPageView course={course} page={page} audience={settings.audience} instagram={settings.social.instagram} />
      </main>
      <Footer settings={settings} minimal />
      <ViewportFx />
    </>
  );
}
