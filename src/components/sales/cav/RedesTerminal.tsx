"use client";

import { useEffect, useState } from "react";

type Line = { text: string; kind?: "cmd" | "out" | "ok" };

/**
 * Terminal animado da página de Redes: uma linha nova por segundo, recomeçando a cada 8 s (só quando está na tela).
 * Sem JavaScript ou com "reduzir movimento", mostra todas as linhas.
 */
export default function RedesTerminal({ title, lines }: { title: string; lines: Line[] }) {
  const [step, setStep] = useState(lines.length);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setInterval> | undefined;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !id) {
        t = 0;
        setStep(0);
        id = setInterval(() => {
          t = (t + 1) % 8;
          setStep(t);
        }, 1000);
      } else if (!e.isIntersecting && id) {
        clearInterval(id);
        id = undefined;
        setStep(lines.length);
      }
    });
    io.observe(root);
    return () => {
      io.disconnect();
      if (id) clearInterval(id);
    };
  }, [root, lines.length]);

  return (
    <div ref={setRoot} className="cav-term">
      <div className="cav-term__bar">
        <span aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {title}
      </div>
      <div className="cav-term__body">
        {lines.map((l, i) => (
          <p key={i} className={`cav-term__${l.kind ?? "out"}${i <= step ? "" : " is-off"}`}>
            {l.text}
          </p>
        ))}
      </div>
    </div>
  );
}
