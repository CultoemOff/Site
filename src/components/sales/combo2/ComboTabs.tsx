"use client";

import { useState } from "react";

export type ComboTab = {
  id: string;
  /** rótulo curto da aba e a cor dela (amarelo = OBS, azul = Redes) */
  label: string;
  sub: string;
  tone: "obs" | "net";
  title: string;
  subtitle: string;
  line: string;
  modules: { num: string; title: string; count: number; items: string[] }[];
};

const Chev = () => (
  <svg className="cb2-chev" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/**
 * "O que vem no combo": duas abas (um curso em cada) e os módulos do curso escolhido, que abrem ao toque.
 * Todas as aulas ficam no HTML (a aba fechada só fica escondida); sem JavaScript, a primeira aba aparece.
 */
export default function ComboTabs({ tabs }: { tabs: ComboTab[] }) {
  const [on, setOn] = useState(tabs[0]?.id);
  return (
    <>
      <div className="cb2-tabs">
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-pressed={on === t.id} className={`cb2-tab cb2-tab--${t.tone}`} onClick={() => setOn(t.id)}>
            <strong>{t.label}</strong>
            <span>{t.sub}</span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} hidden={on !== t.id} className="cb2-course">
          <div className="cb2-course__head">
            <h3>{t.title}</h3>
            <p className="cb2-course__sub">{t.subtitle}</p>
            <p>{t.line}</p>
          </div>
          <p className="cb2-hint">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11V5a2 2 0 0 1 4 0v6m0-2a2 2 0 0 1 4 0v2m0 0a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3l-2.5-4a2 2 0 0 1 3.4-2L9 15" />
            </svg>
            Toque em um módulo para ver as aulas.
          </p>
          <div className="cb2-mods">
            {t.modules.map((m) => (
              <details key={m.title} className="cb2-acc">
                <summary>
                  <span className="cb2-acc__num">{m.num}</span>
                  <span className="cb2-acc__title">{m.title}</span>
                  <span className="cb2-acc__count">{m.count} aulas</span>
                  <Chev />
                </summary>
                <ol>
                  {m.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
