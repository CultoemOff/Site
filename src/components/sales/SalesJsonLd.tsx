import type { Course } from "@/config/courses";
import { getInstructor } from "@/config/instructors";
import type { SalesPage } from "@/config/salesPages";
import { resolvePageV2Price, resolvePrice } from "@/lib/pricing";
import { JsonLd, SITE_URL } from "@/lib/seo";

/**
 * Dados estruturados da página de venda de uma formação: Course (com preço em BRL), trilha e perguntas frequentes.
 * `faq`: as perguntas que estão visíveis na página (padrão: page.faq).
 */
export default function SalesJsonLd({
  course,
  page,
  slug,
  faq,
  v2,
}: {
  course: Course;
  page: SalesPage;
  slug: string;
  faq?: { question: string; answer: string }[];
  /** página nova (layout v2): preço de v2.pricing */
  v2?: boolean;
}) {
  const teacher = getInstructor(course.instructor);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          ...(page.seo?.kicker ? { alternateName: page.seo.kicker } : {}),
          description: page.seo?.description ?? page.subheadline,
          url: `${SITE_URL}/formacoes/${slug}`,
          inLanguage: "pt-BR",
          educationalLevel: "Iniciante",
          ...(page.ogImage ? { image: `${SITE_URL}${page.ogImage}` } : {}),
          teaches: course.topics,
          ...(page.seo?.keywords ? { keywords: page.seo.keywords.join(", ") } : {}),
          provider: { "@type": "Organization", name: "Culto em Off", url: SITE_URL },
          ...(teacher ? { instructor: { "@type": "Person", name: teacher.name } } : {}),
          ...(course.price > 0
            ? {
                offers: {
                  "@type": "Offer",
                  price: (v2 ? resolvePageV2Price(course, page) : resolvePrice(course)).price.toFixed(2),
                  priceCurrency: "BRL",
                  category: "Paid",
                  ...(!(v2 && page.v2?.pricing) && page.promo?.endsAt ? { priceValidUntil: page.promo.endsAt.slice(0, 10) } : {}),
                  ...(course.href ? { url: course.href, availability: "https://schema.org/InStock" } : {}),
                },
              }
            : {}),
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            ...(course.format.hours > 0 ? { courseWorkload: `PT${course.format.hours}H` } : {}),
          },
        }}
      />
      {/* trilha (Início › Formações › curso): aparece no resultado do Google no lugar do endereço */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Formações", item: `${SITE_URL}/formacoes` },
            { "@type": "ListItem", position: 3, name: course.title, item: `${SITE_URL}/formacoes/${slug}` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: (faq ?? page.faq).map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </>
  );
}
