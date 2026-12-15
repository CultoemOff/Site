/**
 * Enfeites de Natal do site, com símbolos cristãos (pedido do Jonas em 14/12/2026). Ligados por XMAS em src/config/site.ts:
 * o gorro de Papai Noel sobre o logo e a manjedoura com a estrela de Belém nos selos e na faixa amarela da oferta.
 */

/** gorro de Papai Noel (fica por cima do canto do logo; mantido a pedido do Jonas) */
export function XmasHat({ className = "" }: { className?: string }) {
  return (
    <svg className={`xmas-hat ${className}`} viewBox="0 0 64 52" aria-hidden="true" focusable="false">
      <path d="M8 40C14 22 26 8 44 6c8-1 12 4 10 12-3-5-8-6-12-4 4 6 6 15 6 26z" fill="#e0242c" />
      <path d="M44 6c8-1 12 4 10 12-3-5-8-6-12-4" fill="#b5161e" />
      <rect x="4" y="36" width="48" height="12" rx="6" fill="#fff" />
      <circle cx="54" cy="20" r="7" fill="#fff" />
    </svg>
  );
}

/** manjedoura com o menino e a estrela acima (selo da oferta e faixa amarela) */
export function XmasManger({ className = "" }: { className?: string }) {
  return (
    <svg className={`xmas-manger ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {/* estrela */}
      <path d="M12 1.2l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z" fill="#f5b400" />
      {/* menino envolto em panos, com auréola */}
      <circle cx="9.6" cy="12.6" r="2.6" fill="none" stroke="#f5b400" strokeWidth="1" />
      <circle cx="9.6" cy="12.6" r="1.6" fill="#f1c9a5" />
      <path d="M11 12.2c2.4-.8 5.2-.6 6.6.9.6.7.3 1.8-.6 1.9H9.4c-.2-1.2.4-2.4 1.6-2.8z" fill="#f4efe6" />
      {/* manjedoura */}
      <path d="M4.5 15h15l-1.6 3.2H6.1z" fill="#8a5a2b" />
      <path d="M6.6 18.2 4.8 22.4M17.4 18.2l1.8 4.2M9 18.2l-1 4.2M15 18.2l1 4.2" stroke="#6b4320" strokeWidth="1.4" strokeLinecap="round" />
      {/* palha */}
      <path d="M5.2 15l1-1.4M7.2 15l.6-1.6M17.8 15l-.8-1.5M19 15l-.4-1.2" stroke="#e0b44c" strokeWidth=".8" strokeLinecap="round" />
    </svg>
  );
}

/** pontos da borda recortada do selo (círculo "dentado", como o selo da Black Friday) */
const SEAL_PATH = (() => {
  const n = 22;
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 === 0 ? 58 : 52;
    pts.push(`${(60 + r * Math.cos(a)).toFixed(1)},${(60 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z`;
})();

/**
 * Selo "Oferta de Natal" das páginas de curso (no lugar do selo da Black Friday), com o gorro por cima.
 * `off` aparece embaixo (ex.: "43% OFF"); decorativo: o preço e o desconto também estão no texto da página.
 */
export function XmasSeal({ off, className = "" }: { off?: string; className?: string }) {
  return (
    <span className={`xmas-seal ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120" focusable="false">
        <path d={SEAL_PATH} fill="#0b0d12" stroke="#ffd43b" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="60" cy="60" r="44" fill="none" stroke="#ffd43b" strokeWidth="1" strokeDasharray="2 3" opacity=".7" />
        <text x="60" y="52" textAnchor="middle" className="xmas-seal__t1">
          OFERTA
        </text>
        <text x="60" y="72" textAnchor="middle" className="xmas-seal__t2">
          DE NATAL
        </text>
        {off && (
          <text x="60" y="88" textAnchor="middle" className="xmas-seal__t3">
            {off}
          </text>
        )}
      </svg>
      <XmasHat className="xmas-seal__hat" />
    </span>
  );
}
