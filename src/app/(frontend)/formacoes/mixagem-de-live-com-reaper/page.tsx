import type { Metadata } from "next";
import ViewportFx from "@/components/fx/ViewportFx";
import ReaperPageView from "@/components/sales/ReaperPageView";

export const revalidate = 3600;

// no ar só pelo link (pedido do Jonas em 01/12/2026): fora do Google e do sitemap até o lançamento
export const metadata: Metadata = {
  title: { absolute: "Mixagem de Live de Igreja com Reaper · Culto em Off" },
  description:
    "Curso de mixagem do áudio da live da igreja no Reaper, com André Marcelo. Do cabo que sai da mesa de som até o som que chega no YouTube.",
  alternates: { canonical: "/formacoes/mixagem-de-live-com-reaper" },
  robots: { index: false, follow: false },
};

export default function ReaperPage() {
  return (
    <>
      <main id="conteudo" tabIndex={-1}>
        <ReaperPageView />
      </main>
      <ViewportFx />
    </>
  );
}
