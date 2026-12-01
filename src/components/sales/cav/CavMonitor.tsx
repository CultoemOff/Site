"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** `tag` (ex.: "OBS", "REDE"): no lugar de "CAM n" na miniatura e de "PGM" no selo; "REDE" fica azul, o resto amarelo */
type Frame = { src: string; alt: string; title: string; text: string; tag?: string };

/**
 * Monitor com as fotos das aulas: troca de foto sozinho a cada 3 s (só quando está na tela);
 * ao tocar numa miniatura, fica nela e para de trocar. Sem JavaScript, fica na primeira foto.
 * "pgm" = monitor de corte (borda vermelha, selo PGM, "CAM 1"); "net" = borda azul e LED verde na miniatura ativa.
 */
export default function CavMonitor({ frames, variant = "pgm" }: { frames: Frame[]; variant?: "pgm" | "net" }) {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [visible, setVisible] = useState(false);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(root);
    return () => io.disconnect();
  }, [root]);

  useEffect(() => {
    if (pinned || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % frames.length), 3000);
    return () => clearInterval(id);
  }, [pinned, visible, frames.length]);

  const cur = frames[active];
  return (
    <div ref={setRoot} className="cav-monitor-wrap">
      <div className={`cav-monitor cav-monitor--${variant}`}>
        <div className="cav-monitor__pgm">
          {frames.map((f, i) => (
            <Image
              key={f.src}
              src={f.src}
              alt={f.alt}
              fill
              sizes="(max-width: 800px) 100vw, 740px"
              loading="lazy"
              className={i === active ? "is-on" : ""}
              aria-hidden={i === active ? undefined : true}
            />
          ))}
          {variant === "pgm" && (
            <span className="cav-monitor__tag">
              <i aria-hidden="true" />
              {cur.tag ?? "PGM"}
            </span>
          )}
        </div>
        <div className="cav-monitor__thumbs">
          {frames.map((f, i) => (
            <button
              key={f.src}
              type="button"
              aria-label={f.title}
              aria-pressed={i === active}
              className={i === active ? "is-on" : ""}
              onClick={() => {
                setActive(i);
                setPinned(true);
              }}
            >
              <Image src={f.src} alt="" fill sizes="190px" loading="lazy" />
              {f.tag ? (
                <span className={f.tag === "REDE" ? "is-net" : "is-obs"}>{f.tag}</span>
              ) : (
                <span>
                  {variant === "net" ? <i aria-hidden="true" /> : "CAM "}
                  {i + 1}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <p className="cav-monitor__cap">
        <strong>{cur.title}</strong>
        <span>{cur.text}</span>
      </p>
    </div>
  );
}
