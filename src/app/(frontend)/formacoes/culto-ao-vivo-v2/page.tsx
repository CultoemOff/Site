import { permanentRedirect } from "next/navigation";

// Rascunho da página nova (01/12/2026): virou a página oficial; o endereço antigo leva até ela.
export default function Rascunho() {
  permanentRedirect("/formacoes/culto-ao-vivo-com-excelencia");
}
