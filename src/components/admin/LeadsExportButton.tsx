"use client";

import { useEffect, useState } from "react";

type Source = { source: string; total: number };

/** nomes amigáveis das origens mais comuns */
const LABEL: Record<string, string> = {
  "ptz-control-web": "PTZ Control Web",
  "church-lower-thirds": "Church Lower Thirds",
};

/**
 * Botão "Baixar CSV" no topo da lista de cadastros (pedido do Jonas em 27/11/2026).
 * Baixa todos os cadastros ou só os de uma origem; o arquivo abre direto no Excel ou no Google Planilhas.
 */
export default function LeadsExportButton() {
  const [sources, setSources] = useState<Source[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [source, setSource] = useState("");

  useEffect(() => {
    fetch("/api/leads/sources", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { total: number; sources: Source[] } | null) => {
        if (!d) return;
        setTotal(d.total);
        setSources(d.sources.filter((s) => s.source));
      })
      .catch(() => undefined);
  }, []);

  const href = `/api/leads/export-csv${source ? `?source=${encodeURIComponent(source)}` : ""}`;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, margin: "0 0 18px" }}>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 14 }}>
        Origem
        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          style={{ minHeight: 40, padding: "0 10px", borderRadius: 4, background: "var(--theme-input-bg, #0b1224)", color: "inherit", border: "1px solid var(--theme-elevation-150, #2a3242)" }}
        >
          <option value="">Todas{total != null ? ` (${total})` : ""}</option>
          {sources.map((s) => (
            <option key={s.source} value={s.source}>
              {LABEL[s.source] ?? s.source} ({s.total})
            </option>
          ))}
        </select>
      </label>
      <a
        href={href}
        download
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          minHeight: 40,
          padding: "0 18px",
          borderRadius: 4,
          background: "#1d4ed8",
          color: "#fff",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Baixar CSV
      </a>
      <span style={{ fontSize: 13, opacity: 0.7 }}>Abre no Excel ou no Google Planilhas.</span>
    </div>
  );
}
