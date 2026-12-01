"use client";

import { useState, type ReactNode } from "react";

type Tab = "trilhas" | "mixer" | "eq" | "fx";
const TABS: { id: Tab; label: string }[] = [
  { id: "trilhas", label: "Trilhas" },
  { id: "mixer", label: "Mixer" },
  { id: "eq", label: "EQ" },
  { id: "fx", label: "Efeitos" },
];
const CAPTIONS: Record<Tab, string> = {
  trilhas: "Cada microfone da mesa vira uma trilha. O culto fica gravado em multipista, e você treina a mixagem durante a semana, sem a pressão do ao vivo.",
  mixer: "O mix da live tem volumes próprios, diferentes dos do templo. O master fica travado no volume que o YouTube espera.",
  eq: "Você aprende a tirar o grave embolado e dar clareza para a voz, olhando a curva e ouvindo a diferença.",
  fx: "Gate, EQ, compressor, reverb e limiter entram em cadeia em cada trilha. Você aprende o que cada efeito faz, em que ordem usar e quando é demais.",
};

/** "Por dentro do curso": quatro telas ilustradas (os painéis vêm prontos do servidor) com abas e legenda. */
export default function ReaperTabs({ panels }: { panels: Record<Tab, ReactNode> }) {
  const [tab, setTab] = useState<Tab>("trilhas");
  return (
    <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "6px", background: "#050a18", borderRadius: "12px", padding: "5px" }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            style={{
              minHeight: "44px",
              border: 0,
              borderRadius: "8px",
              cursor: "pointer",
              font: "600 13px/1 var(--font-sans),sans-serif",
              background: tab === t.id ? "#3b8cff" : "transparent",
              color: tab === t.id ? "#050a18" : "#c9d4ee",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{"background": "#10141c", "border": "1px solid #2a3142", "borderRadius": "14px", "overflow": "hidden", "boxShadow": "0 24px 60px rgba(0,0,0,.45)"} as React.CSSProperties}>
      <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "9px 12px", "background": "#181d28", "borderBottom": "1px solid #2a3142"} as React.CSSProperties}>
      <span aria-hidden="true" style={{"display": "flex", "gap": "5px"} as React.CSSProperties}><span style={{"width": "9px", "height": "9px", "borderRadius": "50%", "background": "#ff5d5d"} as React.CSSProperties}></span><span style={{"width": "9px", "height": "9px", "borderRadius": "50%", "background": "#ffd43b"} as React.CSSProperties}></span><span style={{"width": "9px", "height": "9px", "borderRadius": "50%", "background": "#35d07f"} as React.CSSProperties}></span></span>
      <span style={{"flex": "1", "font": "500 11px/1 var(--font-mono),monospace", "color": "#a9b6d6", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"} as React.CSSProperties}>culto-domingo · mix da live</span>
      <span style={{"font": "500 11px/1 var(--font-mono),monospace", "color": "#35d07f", "fontVariantNumeric": "tabular-nums"} as React.CSSProperties}>−14.2 LUFS</span>
      </div>
        {panels[tab]}
      </div>

      <p style={{ margin: 0, fontSize: "15px", color: "#c9d4ee", minHeight: "68px" }}>{CAPTIONS[tab]}</p>
    </>
  );
}
