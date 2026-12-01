import { COMBO_PAGE } from "@/config/comboPage";
import { COMBO, formatPrice, type Course } from "@/config/courses";
import ExitPopup from "./ExitPopup";

/**
 * Aviso de saída que leva à página do combo (home e páginas de download dos softwares, pedido do Jonas em 27/11/2026).
 * Desde 01/12/2026 leva à página nova do combo (R$ 98, "Preço promocional", sem prazo nem contagem).
 * Aparece uma vez por visita (id "combo").
 */
export default function ComboExitPopup({ courses, location }: { courses: Course[]; location: string }) {
  const combo = COMBO;
  const price = COMBO_PAGE.priceV2;
  if (!combo || !(price > 0)) return null;
  const main = courses.find((c) => c.id === combo.main);
  const bump = courses.find((c) => c.id === combo.bump);
  if (!main || !bump) return null;
  // preço cheio dos dois cursos separados
  const full = (main.priceFrom ?? main.price) + (bump.priceFrom ?? bump.price);
  const off = full > price ? Math.round((1 - price / full) * 100) : 0;
  if (off <= 0) return null;
  const short = (c: Course) => c.title.split(":")[0];
  return (
    <ExitPopup
      id="combo"
      productName={`Combo ${short(main)} + ${short(bump)}`}
      itemId={COMBO_PAGE.v2Slug}
      location={location}
      badge="Preço promocional"
      title={`Antes de sair: ${off}% de desconto nos dois cursos`}
      text={`${short(main)} (a live do culto no OBS) + ${short(bump)} (a rede que segura a live), numa compra só, com 2 certificados e acesso vitalício.`}
      priceFrom={formatPrice(full)}
      price={formatPrice(price)}
      ctaHref={`/formacoes/${COMBO_PAGE.v2Slug}`}
      ctaLabel="Ver o combo"
    />
  );
}
