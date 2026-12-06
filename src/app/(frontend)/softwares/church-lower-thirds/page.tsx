import { SoftwarePage, softwareMetadata } from "@/components/software-page/SoftwarePages";

// página de download em português (conteúdo em src/components/software-page)
export const revalidate = 3600;

export const metadata = softwareMetadata("clt", "pt");

export default function Page() {
  return <SoftwarePage kind="clt" lang="pt" />;
}
