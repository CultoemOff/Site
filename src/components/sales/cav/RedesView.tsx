import Image from "next/image";
import SalesTracking from "@/components/analytics/SalesTracking";
import UtmifyPixel from "@/components/analytics/UtmifyPixel";
import { formatInstallments, formatPrice, type Course } from "@/config/courses";
import { getInstructor } from "@/config/instructors";
import { lessonCount, moduleLessons, type SalesPage } from "@/config/salesPages";
import { XmasHat, XmasManger, XmasSeal } from "@/components/ui/Xmas";
import { GUARANTEE_DAYS, LOGO_H_SIZE, LOGO_H_SRC, XMAS } from "@/config/site";
import { resolvePageV2Price } from "@/lib/pricing";
import Countdown from "../Countdown";
import ExitPopup from "../ExitPopup";
import SalesVideo from "../SalesVideo";
import CavCountUp from "./CavCountUp";
import CavMonitor from "./CavMonitor";
import RedesTerminal from "./RedesTerminal";
import { Check, Chev, CompareIcon, Seals, Star } from "./parts";
import "../sales.css";
import "./cav.css";

/**
 * Página de venda da Redes para Igrejas, layout novo (v2): textos curtos, diagrama da rede animado, terminal com ping,
 * monitor com as fotos das aulas e faixas de temas. Mesmas peças e CSS da Culto ao Vivo (cav.css).
 * Os dados vêm de SALES_PAGES["redes-para-igrejas"] (com o bloco v2) e do curso.
 */

/** linha de cima do diagrama: internet → roteador → switch (o roteador em destaque) */
const NET: { label: string; on?: boolean; d: React.ReactNode }[] = [
  {
    label: "Internet",
    d: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </>
    ),
  },
  {
    label: "Roteador",
    on: true,
    d: (
      <>
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 16.5h.01M11 16.5h.01M8 13V8M16 13V5" />
      </>
    ),
  },
  {
    label: "Switch",
    d: (
      <>
        <rect x="2.5" y="8" width="19" height="8" rx="2" />
        <path d="M6.5 12h.01M10 12h.01M13.5 12h.01M17 12h.01" />
      </>
    ),
  },
];

export default function RedesView({ course, page }: { course: Course; page: SalesPage }) {
  const v2 = page.v2!;
  const teacher = getInstructor(course.instructor);
  const { price, priceFrom, off, promo, installments } = resolvePageV2Price(course, page);
  const endsAt = promo?.endsAt;
  const promoOn = Boolean(promo);
  const hasLink = Boolean(course.href);
  const buyHref = course.href ?? "#oferta";
  // todos os botões "Quero me inscrever" levam direto ao checkout da Hotmart (pedido do Jonas em 01/12/2026)
  const buy = (location: string) => ({
    href: buyHref,
    ...(hasLink ? { target: "_blank", rel: "noopener noreferrer" } : {}),
    "data-track": "begin_checkout",
    "data-track-label": course.title,
    "data-track-id": course.id,
    "data-track-value": price,
    "data-track-location": location,
  });
  const short = (v: number) => (Number.isInteger(v) ? `R$ ${v}` : formatPrice(v));
  const priceShort = short(price);
  const fromShort = priceFrom ? short(priceFrom) : "";
  // sem valor de parcela cadastrado: texto genérico (as parcelas aparecem no checkout da Hotmart)
  const parcel = installments ? `ou ${formatInstallments(installments)} no cartão` : "ou parcelado no cartão";
  const lessons = lessonCount(page.modules);
  const mods = page.modules.length;
  const rating = page.trust?.rating ? Number(page.trust.rating) : 0;
  const ratingTxt = page.trust?.rating?.replace(".", ",");
  const students = Number(page.studentsLabel?.match(/\d+/)?.[0] ?? 0);
  const learn = page.learn?.items ?? [];
  const half = Math.ceil(learn.length / 2);
  const frames = (page.inside?.frames ?? [])
    .filter((f) => f.src)
    .map((f, i) => ({ src: f.src!, alt: f.alt, title: f.title, text: v2.frameTexts[i] ?? f.text }));
  const bonusImgs = (page.materials?.items ?? []).filter((m) => m.image);
  const lastModule = page.modules[page.modules.length - 1];
  const hasProject = lastModule?.tag === "Projeto final";
  const pitch = v2.exitPitch ?? page.exitPitch ?? "";
  const promoLabel = promo?.label ?? "";

  const timer = endsAt ? <Countdown endsAt={endsAt} variant="hms" /> : null;
  const lane = (items: string[], cls: string) => (
    <div className={`cav-lane ${cls}`}>
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
      {items.map((t) => (
        <span key={`${t}-2`} aria-hidden="true">
          {t}
        </span>
      ))}
    </div>
  );
  // IP em duas cores: a "rua" (rede) e a "casa" (último número)
  const ip = (v: string) => {
    const k = v.lastIndexOf(".");
    return (
      <span className="cav-ip">
        <span>{v.slice(0, k)}</span>
        <b>{v.slice(k)}</b>
      </span>
    );
  };

  return (
    <div className="cav">
      {/* ---------- faixa amarela com a contagem ---------- */}
      {/* só com prazo: a faixa existe para a contagem */}
      {promoOn && endsAt && (
        <div className="cav-bar" role="note">
          <span>{promoLabel} termina em</span>
          {timer}
        </div>
      )}

      {/* ---------- cabeçalho ---------- */}
      <header className="cav-head">
        <span className="cav-head__brand">
          <Image className="cav-head__logo" src={LOGO_H_SRC} alt="Culto em Off" width={LOGO_H_SIZE.width} height={LOGO_H_SIZE.height} priority />
          {XMAS && <XmasHat />}
        </span>
        {ratingTxt && (
          <span className="cav-pill">
            <Star />
            Nota {ratingTxt} dos alunos
          </span>
        )}
      </header>

      {/* ---------- topo ---------- */}
      <section className="cav-hero">
        <div className="cav-hero__in">
          <div className="cav-hero__text">
            <h1>
              <span className="cav-kicker">{page.seo?.kicker ?? course.title}</span>
              <span className="cav-hero__title">{page.headline}</span>
            </h1>
            <p className="cav-hero__sub">{v2.subheadline}</p>
          </div>

          {page.videoUrl && (
            <div
              className="cav-video"
              style={page.videoSize ? ({ "--video-ar": `${page.videoSize.width} / ${page.videoSize.height}` } as React.CSSProperties) : undefined}
            >
              <SalesVideo src={page.videoUrl} poster={page.videoPoster} vertical title={`Apresentação da formação ${course.title}`} autoplayMobile={page.videoAutoplay} />
              {XMAS && promoOn && off > 0 && <XmasSeal off={`${off}% OFF`} />}
              <span className="cav-live cav-live--ok" aria-hidden="true">
                <i />
                LINK OK
              </span>
            </div>
          )}

          <div className="cav-hero__buy">
            <a className="cav-cta cav-cta--stack" {...buy("topo")}>
              <strong>Quero me inscrever por {priceShort}</strong>
              <span>
                {promoOn && fromShort && (
                  <>
                    <s>de {fromShort}</s>
                    {" · "}
                  </>
                )}
                {parcel.replace(" no cartão", installments ? "" : " no cartão")}
              </span>
            </a>
            <Seals />
          </div>
        </div>
      </section>

      {/* ---------- faixa de números ---------- */}
      <div className="cav-stats">
        <dl>
          <div>
            <dt>aulas</dt>
            <dd>
              <CavCountUp value={lessons} />
            </dd>
          </div>
          <div>
            <dt>módulos</dt>
            <dd>
              <CavCountUp value={mods} />
            </dd>
          </div>
          {rating > 0 && (
            <div>
              <dt>nota dos alunos</dt>
              <dd>
                <CavCountUp value={rating} decimals={1} />
              </dd>
            </div>
          )}
          {students > 0 ? (
            <div>
              <dt>alunos</dt>
              <dd>
                <CavCountUp value={students} prefix="+" />
              </dd>
            </div>
          ) : (
            <div>
              <dt>dias de garantia</dt>
              <dd>{GUARANTEE_DAYS}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* ---------- diagrama da rede ---------- */}
      {v2.devices && (
        <section className="cav-sec" aria-labelledby="rd-rede" data-track-view="rede">
          <div className="cav-wrap">
            <p className="cav-kicker">Por dentro da cabine</p>
            <h2 id="rd-rede" className="cav-h2">
              Entenda a rede da igreja, do roteador à câmera.
            </h2>
            <div className="rd-net">
              <div className="cav-path cav-path--net" aria-hidden="true">
                <span className="cav-path__line">
                  <i />
                </span>
                {NET.map((p) => (
                  <div key={p.label} className={p.on ? "is-on" : ""}>
                    <span className="cav-path__ico">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {p.d}
                      </svg>
                    </span>
                    <span className="cav-path__label">{p.label}</span>
                  </div>
                ))}
              </div>
              <span className="rd-net__drop" aria-hidden="true" />
              <ul className="rd-net__devices">
                {v2.devices.map((d, i) => (
                  <li key={d.name}>
                    <span className="rd-net__name">
                      <i aria-hidden="true" style={{ animationDelay: `${i * 0.3}s` }} />
                      {d.name}
                    </span>
                    {ip(d.ip)}
                  </li>
                ))}
              </ul>
            </div>
            <p className="rd-net__note">
              <strong className="rd-street">{v2.devices[0].ip.slice(0, v2.devices[0].ip.lastIndexOf("."))}</strong> é a rua.{" "}
              <strong className="rd-house">O último número</strong> é a casa. Cada equipamento com o seu endereço.
            </p>
          </div>
        </section>
      )}

      {/* ---------- problema e solução + terminal ---------- */}
      <section className="cav-sec cav-sec--alt" aria-labelledby="rd-muda" data-track-view="problema">
        <div className="cav-wrap">
          <p className="cav-kicker">O que muda</p>
          <h2 id="rd-muda" className="cav-h2">
            Chega de Wi-Fi caindo e câmera travando.
          </h2>
          <ul className="cav-pairs">
            {v2.compare.map((c) => (
              <li key={c.after}>
                <span className="cav-pairs__ico" aria-hidden="true">
                  <CompareIcon anim={c.anim} />
                </span>
                <p>
                  <s>{c.before}</s>
                  <strong>{c.after}</strong>
                </p>
              </li>
            ))}
          </ul>
          {v2.terminal && <RedesTerminal title={page.inside?.terminal.title || "Os comandos que resolvem"} lines={v2.terminal} />}
        </div>
      </section>

      {/* ---------- monitor com as fotos das aulas ---------- */}
      {frames.length > 0 && (
        <section className="cav-sec" aria-labelledby="rd-aulas" data-track-view="aulas">
          <div className="cav-wrap">
            <p className="cav-kicker">Por dentro das aulas</p>
            <h2 id="rd-aulas" className="cav-h2">
              Redes do zero, sem ser de TI.
            </h2>
            <CavMonitor frames={frames} variant="net" />
          </div>
        </section>
      )}

      {/* ---------- temas e módulos ---------- */}
      <section id="modulos" className="cav-sec cav-sec--alt cav-sec--full" aria-labelledby="rd-conteudo" data-track-view="modulos">
        <div className="cav-wrap">
          <p className="cav-kicker">Conteúdo</p>
          <h2 id="rd-conteudo" className="cav-h2">
            O que você aprende no curso de redes.
          </h2>
        </div>
        {learn.length > 0 && (
          <div className="cav-lanes">
            {lane(learn.slice(0, half), "cav-lane--a")}
            {lane(learn.slice(half), "cav-lane--b")}
          </div>
        )}
        <div className="cav-wrap cav-mods">
          <h3>
            {mods} módulos, {lessons} aulas{hasProject ? " e projeto final" : ""}
          </h3>
          {page.modules.map((m, i) => (
            <details key={m.title} className="cav-acc">
              <summary>
                <span className="cav-acc__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="cav-acc__title">
                  {m.title}
                  {m.tag === "Projeto final" && !/projeto final/i.test(m.title) ? " (projeto final)" : ""}
                </span>
                <span className="cav-acc__count">{moduleLessons(m)} aulas</span>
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
      </section>

      {/* ---------- professor ---------- */}
      {teacher && (
        <section className="cav-sec" aria-labelledby="rd-prof" data-track-view="professor">
          <div className="cav-wrap cav-teacher">
            <Image
              src={teacher.photoScene ?? teacher.photo}
              alt={`${teacher.name}, professor do curso, operando uma mesa de som`}
              width={264}
              height={330}
              sizes="132px"
              loading="lazy"
            />
            <div className="cav-teacher__who">
              <p className="cav-kicker">Quem ensina</p>
              <h2 id="rd-prof">{teacher.name}</h2>
              <p>Idealizador do Culto em Off.</p>
            </div>
            {teacher.stats && (
              <div className="cav-teacher__stats">
                {teacher.stats.map((s) => (
                  <p key={s.label}>
                    <strong>{s.value}</strong>
                    <span>{s.label.replace("de experiência profissional ", "")}</span>
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- avaliações ---------- */}
      {page.proofs && page.proofs.length > 0 && (
        <section className="cav-sec cav-sec--alt cav-sec--full" aria-labelledby="rd-aval" data-track-view="depoimentos">
          <div className="cav-wrap">
            <p className="cav-kicker">Avaliações de alunos</p>
            <h2 id="rd-aval" className="cav-h2">
              {ratingTxt ? `Nota ${ratingTxt} de quem já fez o curso.` : "O que dizem os alunos."}
            </h2>
          </div>
          <div className="cav-reviews">
            {page.proofs.map((p) => (
              <figure key={p.name}>
                {p.rating ? (
                  <span className="cav-stars" role="img" aria-label={`Nota ${p.rating} de 5`}>
                    {Array.from({ length: p.rating }, (_, i) => (
                      <Star key={i} />
                    ))}
                  </span>
                ) : null}
                <p className="cav-reviews__title">{v2.proofTitles[p.name] ?? p.title}</p>
                <blockquote>{p.text}</blockquote>
                <figcaption>
                  {p.name} · {v2.proofCaptions?.[p.name] ?? "aluno do curso"}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ---------- oferta ---------- */}
      <section id="oferta" className="cav-sec" aria-labelledby="rd-oferta" data-track-view="oferta">
        <div className="cav-offer">
          {promoOn && (
            <div className="cav-offer__promo">
              <span>
                {XMAS && <XmasManger />}
                {promoLabel.replace(/^Preço\s+/i, "")}
              </span>
              {timer}
            </div>
          )}
          <h2 id="rd-oferta">{course.title}</h2>
          <ul className="cav-offer__list">
            <li>
              <Check />
              {lessons} aulas em {mods} módulos
            </li>
            {v2.offerItems.map((it) => (
              <li key={it}>
                <Check />
                {it}
              </li>
            ))}
          </ul>
          {v2.bonusCards && bonusImgs.length > 0 && (
            <div className="cav-bonus">
              {v2.bonusCards.map((b, i) => {
                const img = bonusImgs[i]?.image;
                return img ? (
                  <figure key={b.title}>
                    <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 560px) 45vw, 240px" loading="lazy" />
                    <figcaption>
                      <span>{b.tag}</span>
                      {b.title}
                    </figcaption>
                  </figure>
                ) : null;
              })}
            </div>
          )}
          <div className="cav-offer__price">
            {promoOn && fromShort ? <s>de {fromShort}</s> : null}
            <p>
              <strong>{priceShort}</strong>
              {page.cashLabel && <span>{page.cashLabel}</span>}
            </p>
            <span>{parcel}</span>
          </div>
          <a className="cav-cta cav-cta--ring" {...buy("oferta")}>
            Quero me inscrever
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
            {hasLink && <span className="sr-only"> (abre em nova aba)</span>}
          </a>
          <div className="cav-guarantee">
            <span aria-hidden="true">{GUARANTEE_DAYS}</span>
            <p>
              <strong>{GUARANTEE_DAYS} dias de garantia.</strong> Não gostou, recebe 100% de volta.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- perguntas, chamada final e versículo ---------- */}
      <section className="cav-sec cav-sec--alt" aria-labelledby="rd-faq" data-track-view="duvidas">
        <div className="cav-wrap">
          <p className="cav-kicker">Dúvidas</p>
          <h2 id="rd-faq" className="cav-h2">
            Perguntas frequentes
          </h2>
          <div className="cav-faq">
            {v2.faq.map((f) => (
              <details key={f.question} className="cav-acc">
                <summary>
                  <h3>{f.question}</h3>
                  <Chev />
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="cav-final" data-track-view="final">
            {page.finalTitle}
          </p>
          <a className="cav-cta cav-cta--final" {...buy("final")}>
            Quero me inscrever por {priceShort}
          </a>
          {page.verse && (
            <blockquote className="cav-verse">
              “{page.verse.text}”
              <cite>{page.verse.ref}</cite>
            </blockquote>
          )}
        </div>
      </section>

      {/* ---------- barra fixa de compra ---------- */}
      <div className="cav-sticky">
        {XMAS && <XmasSeal className="xmas-seal--mini" />}
        <p>
          {promoOn && fromShort && <s>de {fromShort}</s>}
          <strong>{priceShort}</strong>
        </p>
        <a className="cav-cta" {...buy("barra fixa")}>
          Quero me inscrever
        </a>
      </div>

      {/* ---------- aviso ao sair da página (mesma regra das outras páginas) ---------- */}
      {promoOn && priceFrom && (
        <ExitPopup
          id={course.id}
          productName={course.title}
          itemId={course.id}
          value={hasLink ? price : undefined}
          badge={promoLabel}
          title={endsAt ? "Espere! O preço de lançamento não vai durar." : `Espere! Você ainda tem ${off}% de desconto.`}
          text={endsAt ? `${pitch} Garanta agora ${off}% de desconto antes que o prazo acabe.` : `${pitch} Garanta agora o preço de lançamento, com ${GUARANTEE_DAYS} dias de garantia.`}
          priceFrom={formatPrice(priceFrom)}
          price={formatPrice(price)}
          endsAt={endsAt}
          ctaHref={buyHref}
          ctaLabel={page.ctaWithPrice ? `Quero por ${priceShort}` : "Quero aproveitar o desconto"}
          external={hasLink}
        />
      )}

      <SalesTracking itemId={course.id} name={course.title} value={price} />
      {page.utmifyPixelId && <UtmifyPixel pixelId={page.utmifyPixelId} />}
    </div>
  );
}
