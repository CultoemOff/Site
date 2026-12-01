"use client";

import { useEffect, useState } from "react";

/**
 * Número da faixa do topo que conta de zero até o valor ao abrir a página (1,4 s, desacelerando).
 * O servidor já entrega o valor final: sem JavaScript ou com "reduzir movimento", ele fica parado.
 */
export default function CavCountUp({ value, decimals = 0, prefix = "" }: { value: number; decimals?: number; prefix?: string }) {
  const [k, setK] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const x = Math.min(1, (t - t0) / 1400);
      setK(1 - Math.pow(1 - x, 3));
      if (x < 1) raf = requestAnimationFrame(step);
    };
    setK(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const n = value * k;
  return <>{prefix + (decimals ? n.toFixed(decimals).replace(".", ",") : String(Math.round(n)))}</>;
}
