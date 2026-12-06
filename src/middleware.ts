import { NextResponse, type NextRequest } from "next/server";

/**
 * Idioma automático das páginas de download dos softwares (pedido do Jonas em 06/12/2026):
 * quem abre a página em português com o navegador em inglês ou espanhol vai para /en/… ou /es/….
 * Não redireciona quando a pessoa já escolheu um idioma pelas bandeiras (cookie "coe-lang") nem robôs de busca.
 */
const BOTS = /bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|whatsapp|embedly|vercel/i;

export function middleware(req: NextRequest) {
  if (req.cookies.get("coe-lang")) return NextResponse.next();
  if (BOTS.test(req.headers.get("user-agent") ?? "")) return NextResponse.next();
  // primeiro idioma da lista do navegador (ex.: "en-US,en;q=0.9,pt;q=0.8" → "en")
  const first = (req.headers.get("accept-language") ?? "").split(",")[0]?.trim().slice(0, 2).toLowerCase();
  if (first !== "en" && first !== "es") return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/${first}${url.pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/softwares/ptz-control-web", "/softwares/church-lower-thirds"],
};
