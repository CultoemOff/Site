import { SoftwarePage, softwareMetadata } from "@/components/software-page/SoftwarePages";

// página de download em inglês (conteúdo em src/components/software-page)
export const revalidate = 3600;

export const metadata = softwareMetadata("ptz", "en");

export default function Page() {
  return <SoftwarePage kind="ptz" lang="en" />;
}
