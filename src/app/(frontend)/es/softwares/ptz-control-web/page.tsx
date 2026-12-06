import { SoftwarePage, softwareMetadata } from "@/components/software-page/SoftwarePages";

// página de download em espanhol (conteúdo em src/components/software-page)
export const revalidate = 3600;

export const metadata = softwareMetadata("ptz", "es");

export default function Page() {
  return <SoftwarePage kind="ptz" lang="es" />;
}
