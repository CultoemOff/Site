import type { SalesV2 } from "@/config/salesPages";
import { GUARANTEE_DAYS } from "@/config/site";

/** Peças comuns do layout novo (v2) das páginas de venda: Culto ao Vivo e Redes para Igrejas. */

type CompareAnim = SalesV2["compare"][number]["anim"];

export const Star = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="m12 2 3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6l-6.3 3.6 1.5-7L2 9.4l7-.8z" />
  </svg>
);
export const Chev = () => (
  <svg className="cav-chev" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12 5 5 9-10" />
  </svg>
);

/** selos de confiança abaixo do botão do topo */
export function Seals() {
  return (
    <ul className="cav-seals">
      <li>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        Garantia de {GUARANTEE_DAYS} dias
      </li>
      <li>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        Compra segura pela Hotmart
      </li>
      <li>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
        </svg>
        Acesso imediato
      </li>
    </ul>
  );
}

export function CompareIcon({ anim }: { anim: CompareAnim }) {
  if (anim === "eq")
    return (
      <span className="cav-eq">
        <i />
        <i />
        <i />
      </span>
    );
  if (anim === "spin")
    return (
      <svg className="cav-spin" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M12 3a9 9 0 1 1-9 9" />
      </svg>
    );
  if (anim === "wifi")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="cav-pulse cav-d2" d="M5 12.5a10 10 0 0 1 14 0" />
        <path className="cav-pulse cav-d1" d="M8.5 16a5 5 0 0 1 7 0" />
        <path d="M12 19.5h.01" />
        <path className="cav-pulse cav-d3" d="M2 9a14.5 14.5 0 0 1 20 0" />
      </svg>
    );
  if (anim === "cable")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7h6v5H4zM14 12h6v5h-6z" />
        <path className="cav-pulse" d="M10 9.5h2a2 2 0 0 1 2 2v.5" />
        <path d="M7 12v5M17 7v5" />
      </svg>
    );
  if (anim === "cart")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 4h2l2.5 11h10L20 7H6.5" />
        <circle cx="9" cy="19" r="1.5" />
        <circle cx="17" cy="19" r="1.5" />
        <path className="cav-pulse" d="m10.5 10 1.5 1.5 3-3" />
      </svg>
    );
  if (anim === "grid")
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect className="cav-pulse" x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <rect x="13" y="13" width="8" height="8" rx="1.5" />
      </svg>
    );
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle className="cav-pulse" cx="17" cy="9" r="2.4" />
      <path className="cav-pulse" d="M16 14.2c2.9.2 5 2.6 5 5.8" />
    </svg>
  );
}

