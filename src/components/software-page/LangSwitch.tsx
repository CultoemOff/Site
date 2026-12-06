"use client";

import { useEffect } from "react";
import { HTML_LANG, LANGS, softwarePath, type Lang } from "./i18n";

/** nome de cada idioma no próprio idioma (leitor de tela e dica do mouse) */
const LABEL: Record<Lang, string> = { pt: "Português", en: "English", es: "Español" };

/** bandeiras simplificadas (SVG próprio, sem imagem externa) */
function Flag({ lang }: { lang: Lang }) {
  if (lang === "pt")
    return (
      <svg viewBox="0 0 30 20" aria-hidden="true" focusable="false">
        <rect width="30" height="20" fill="#009b3a" />
        <path d="M15 2.5 27 10 15 17.5 3 10z" fill="#fedf00" />
        <circle cx="15" cy="10" r="4.6" fill="#002776" />
        <path d="M10.6 9.2c3-.9 6.3-.6 8.9.9" fill="none" stroke="#fff" strokeWidth=".9" />
      </svg>
    );
  if (lang === "en")
    return (
      <svg viewBox="0 0 30 20" aria-hidden="true" focusable="false">
        <rect width="30" height="20" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#b22234" />
        ))}
        <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      </svg>
    );
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="30" height="20" fill="#aa151b" />
      <rect y="5" width="30" height="10" fill="#f1bf00" />
    </svg>
  );
}

/**
 * Bandeiras para trocar o idioma da página do software. A escolha fica guardada (cookie "coe-lang"),
 * e o redirecionamento automático pelo idioma do navegador (middleware) passa a respeitá-la.
 */
export default function LangSwitch({ lang, slug }: { lang: Lang; slug: string }) {
  // o <html> do site é pt-BR: nas páginas em inglês e espanhol, corrige o idioma para leitores de tela e tradutores
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    return () => {
      document.documentElement.lang = "pt-BR";
    };
  }, [lang]);

  const remember = (l: Lang) => {
    document.cookie = `coe-lang=${l}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <nav className="lang-switch" aria-label="Idioma · Language · Idioma">
      {LANGS.map((l) => (
        <a
          key={l}
          href={softwarePath(l, slug)}
          hrefLang={HTML_LANG[l]}
          lang={HTML_LANG[l]}
          aria-current={l === lang ? "page" : undefined}
          title={LABEL[l]}
          onClick={() => remember(l)}
          data-track="select_language"
          data-track-label={l}
          data-track-location={slug}
        >
          <Flag lang={l} />
          <span className="sr-only">{LABEL[l]}</span>
        </a>
      ))}
    </nav>
  );
}
