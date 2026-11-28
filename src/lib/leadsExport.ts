import type { Endpoint } from "payload";

/**
 * Exportação da lista de cadastros (coleção "leads") em CSV, para abrir no Excel ou no Google Planilhas.
 *   GET /api/leads/export-csv            → todos
 *   GET /api/leads/export-csv?source=x   → só uma origem (ex.: ptz-control-web)
 *   GET /api/leads/sources               → origens que existem, com a quantidade
 * Só funciona para quem está logado no painel.
 */

type Lead = {
  name?: string;
  email?: string;
  church?: string;
  country?: string;
  state?: string;
  dial?: string;
  phone?: string;
  phoneFull?: string;
  source?: string;
  consent?: { accepted?: boolean; at?: string };
  createdAt?: string;
  downloadsCount?: number;
  lastDownloadAt?: string;
  downloads?: { software?: string; platform?: string; at?: string }[];
};

const OS: Record<string, string> = { windows: "Windows", mac: "macOS" };
/** "ptz-control-web (Windows, macOS); church-lower-thirds (Windows)" */
function downloaded(l: Lead) {
  const by = new Map<string, Set<string>>();
  for (const d of l.downloads ?? []) {
    if (!d.software) continue;
    if (!by.has(d.software)) by.set(d.software, new Set());
    if (d.platform) by.get(d.software)!.add(OS[d.platform] ?? d.platform);
  }
  return [...by].map(([s, p]) => (p.size ? `${s} (${[...p].join(", ")})` : s)).join("; ");
}

const deny = () => Response.json({ error: "Faça login no painel." }, { status: 401 });

/** data e hora no horário de Brasília (dd/mm/aaaa hh:mm) */
function brDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).replace(",", "");
}

/** célula do CSV: aspas quando precisa e proteção contra fórmulas (=, +, -, @) ao abrir no Excel */
function cell(v: unknown) {
  let s = v == null ? "" : String(v);
  if (/^[=@\t\r]/.test(s) || /^[+-][^\d]/.test(s)) s = `'${s}`;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const COLUMNS: [string, (l: Lead) => unknown][] = [
  ["Data do cadastro", (l) => brDate(l.createdAt)],
  ["Nome", (l) => l.name],
  ["E-mail", (l) => l.email],
  ["Igreja", (l) => l.church],
  ["País", (l) => l.country],
  ["UF", (l) => l.state],
  // entre parênteses para o Excel não transformar em número (e não perder o +)
  ["Telefone", (l) => (l.phone ? `(+${String(l.dial ?? "").replace(/\D/g, "")}) ${l.phone}` : l.phoneFull ? `(${l.phoneFull})` : "")],
  ["Origem", (l) => l.source],
  ["Baixou?", (l) => ((l.downloadsCount ?? l.downloads?.length ?? 0) > 0 ? "Sim" : "Não")],
  ["Downloads", (l) => l.downloadsCount ?? l.downloads?.length ?? 0],
  ["O que baixou", (l) => downloaded(l)],
  ["Último download", (l) => brDate(l.lastDownloadAt)],
  ["Aceitou receber ofertas", (l) => (l.consent?.accepted ? "Sim" : "")],
  ["Data do aceite", (l) => brDate(l.consent?.at)],
];

export const leadsEndpoints: Endpoint[] = [
  {
    path: "/export-csv",
    method: "get",
    handler: async (req) => {
      if (!req.user) return deny();
      const source = String(req.searchParams?.get("source") ?? "").trim().slice(0, 60);
      const res = await req.payload.find({
        collection: "leads",
        pagination: false,
        depth: 0,
        sort: "-createdAt",
        where: source ? { source: { equals: source } } : undefined,
        overrideAccess: false,
        user: req.user,
      });
      const docs = res.docs as unknown as Lead[];
      // separador ";" e BOM: o Excel em português abre direto, com acentos certos
      const lines = [COLUMNS.map(([h]) => cell(h)).join(";"), ...docs.map((l) => COLUMNS.map(([, f]) => cell(f(l))).join(";"))];
      const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
      const file = `cadastros${source ? `-${source.replace(/[^a-z0-9-]/gi, "")}` : ""}-${today}.csv`;
      return new Response("﻿" + lines.join("\r\n") + "\r\n", {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${file}"`,
          "Cache-Control": "no-store",
        },
      });
    },
  },
  {
    path: "/sources",
    method: "get",
    handler: async (req) => {
      if (!req.user) return deny();
      const res = await req.payload.find({ collection: "leads", pagination: false, depth: 0, select: { source: true }, overrideAccess: false, user: req.user });
      const count: Record<string, number> = {};
      for (const d of res.docs as unknown as Lead[]) {
        const s = d.source || "";
        count[s] = (count[s] ?? 0) + 1;
      }
      const sources = Object.entries(count)
        .map(([source, total]) => ({ source, total }))
        .sort((a, b) => b.total - a.total);
      return Response.json({ total: res.docs.length, sources }, { headers: { "Cache-Control": "no-store" } });
    },
  },
];
