"use client";

import { useState } from "react";

export type ComboPlan = {
  id: string;
  label: string;
  sub: string;
  price: number;
  full: number;
  href: string;
  cta: string;
  inc: string[];
  best?: boolean;
  /** medição: item e nome no begin_checkout */
  trackId: string;
  trackLabel: string;
};

/** "R$ 98" em vez de "R$ 98,00" quando o valor é redondo */
const money = (n: number) => (Number.isInteger(n) ? `R$\u00a0${n}` : n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/ /g, " "));

/**
 * Seletor da oferta do combo: três opções (combo já marcado). Ao trocar, mudam a lista do que está incluso,
 * o preço, o preço riscado, o texto e o link do botão; fora do combo aparece "Por mais R$ X você leva os dois cursos."
 * Sem JavaScript, fica no combo.
 */
export default function ComboPlans({ plans }: { plans: ComboPlan[] }) {
  const [id, setId] = useState(plans[0]?.id);
  const sel = plans.find((p) => p.id === id) ?? plans[0];
  const combo = plans.find((p) => p.best) ?? plans[0];
  return (
    <>
      <div className="cb2-plans">
        {plans.map((p) => (
          <button key={p.id} type="button" aria-pressed={p.id === sel.id} className="cb2-plan" onClick={() => setId(p.id)}>
            <span className="cb2-plan__dot" aria-hidden="true" />
            <span className="cb2-plan__txt">
              <strong>{p.label}</strong>
              <span>{p.sub}</span>
            </span>
            <span className="cb2-plan__price">
              <s>{money(p.full)}</s>
              <strong>{money(p.price)}</strong>
            </span>
            {p.best && <span className="cb2-plan__best">Melhor preço</span>}
          </button>
        ))}
      </div>
      {sel.id !== combo.id && combo.price > sel.price && (
        <p className="cb2-nudge">Por mais {money(combo.price - sel.price)} você leva os dois cursos.</p>
      )}
      <ul className="cb2-inc">
        {sel.inc.map((t) => (
          <li key={t}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 5 5 9-10" />
            </svg>
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <div className="cb2-offer__price">
        {sel.full > sel.price && <s>de {money(sel.full)}</s>}
        <strong>{money(sel.price)}</strong>
      </div>
      <a
        className="cb2-cta cb2-cta--ring"
        href={sel.href}
        target="_blank"
        rel="noopener noreferrer"
        data-track="begin_checkout"
        data-track-label={sel.trackLabel}
        data-track-id={sel.trackId}
        data-track-value={sel.price}
        data-track-location={`oferta (${sel.id})`}
      >
        {sel.cta}
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </>
  );
}
