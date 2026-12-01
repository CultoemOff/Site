import Image from "next/image";
import SalesTracking from "@/components/analytics/SalesTracking";
import UtmifyPixel from "@/components/analytics/UtmifyPixel";
import { formatInstallments, formatPrice, type Course } from "@/config/courses";
import { getInstructor } from "@/config/instructors";
import { lessonCount, moduleLessons, type SalesPage } from "@/config/salesPages";
import { GUARANTEE_DAYS, LOGO_H_SIZE, LOGO_H_SRC } from "@/config/site";
import { resolvePrice } from "@/lib/pricing";
import Countdown from "../Countdown";
import ExitPopup from "../ExitPopup";
import SalesVideo from "../SalesVideo";
import CavCountUp from "./CavCountUp";
import CavMonitor from "./CavMonitor";
import "../sales.css";
import "./cav.css";

/**
 * Página de venda da Culto ao Vivo com Excelência, layout novo (v2): textos curtos, monitor de corte com as fotos
 * das aulas, caminho do sinal e faixas de temas. Animações só em CSS (param com "reduzir movimento").
 * Os dados vêm de SALES_PAGES["culto-ao-vivo-com-excelencia"] (com o bloco v2) e do curso.
 */

const Star = () => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="m12 2 3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6l-6.3 3.6 1.5-7L2 9.4l7-.8z" />
  </svg>
);
const Chev = () => (
  <svg className="cav-chev" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);
const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m5 12 5 5 9-10" />
  </svg>
);

/** caminho do sinal, da câmera ao YouTube (o OBS em destaque) */
const PATH: { label: string; d: React.ReactNode; on?: boolean }[] = [
  {
    label: "Câmeras",
    d: (
      <>
        <rect x="3" y="7" width="12" height="10" rx="2" />
        <path d="m15 11 6-3v8l-6-3" />
      </>
    ),
  },
  { label: "Captura e NDI", d: <path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3" /> },
  {
    label: "OBS Studio",
    on: true,
    d: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M10 9v4l4-2z" />
      </>
    ),
  },
  { label: "Encoder", d: <path d="M4 18a8 8 0 0 1 16 0M12 18l4-6" /> },
  {
    label: "YouTube",
    d: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5z" />
      </>
    ),
  },
];

function CompareIcon({ anim }: { anim: "spin" | "eq" | "grid" | "people" }) {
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

export default function CultoAoVivoView({ course, page }: { course: Course; page: SalesPage }) {
  const v2 = page.v2!;
  const teacher = getInstructor(course.instructor);
  const { price, priceFrom, off, promo, installments } = resolvePrice(course);
  const endsAt = promo?.endsAt;
  const promoOn = Boolean(promo);
  const hasLink = Boolean(course.href);
  const buyHref = course.href ?? "#oferta";
  const priceShort = Number.isInteger(price) ? `R$ ${price}` : formatPrice(price);
  const fromShort = priceFrom ? (Number.isInteger(priceFrom) ? `R$ ${priceFrom}` : formatPrice(priceFrom)) : "";
  const parcel = installments ? formatInstallments(installments) : "";
  const lessons = lessonCount(page.modules);
  const mods = page.modules.length;
  const extra = page.extraModule;
  const rating = page.trust?.rating ? Number(page.trust.rating) : 0;
  const ratingTxt = page.trust?.rating?.replace(".", ",");
  const learn = page.learn?.items ?? [];
  const half = Math.ceil(learn.length / 2);
  const frames = (page.inside?.frames ?? [])
    .filter((f) => f.src)
    .map((f, i) => ({ src: f.src!, alt: f.alt, title: f.title, text: v2.frameTexts[i] ?? f.text }));
  const pitch = page.exitPitch ?? "";
  const promoLabel = promo?.label ?? "";

  const timer = endsAt ? <Countdown endsAt={endsAt} variant="hms" /> : null;
  const lane = (items: string[], cls: string) => (
    <div className={`cav-lane ${cls}`}>
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
      {/* cópia para o movimento contínuo */}
      {items.map((t) => (
        <span key={`${t}-2`} aria-hidden="true">
          {t}
        </span>
      ))}
    </div>
  );

  return (
    <div className="cav">
      {/* ---------- faixa amarela com a contagem ---------- */}
      {promoOn && (
        <div className="cav-bar" role="note">
          <span>{promoLabel} termina em</span>
          {timer}
        </div>
      )}

      {/* ---------- cabeçalho ---------- */}
      <header className="cav-head">
        <Image className="cav-head__logo" src={LOGO_H_SRC} alt="Culto em Off" width={LOGO_H_SIZE.width} height={LOGO_H_SIZE.height} priority />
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
            <div className="cav-video">
              <SalesVideo src={page.videoUrl} poster={page.videoPoster} vertical title={`Apresentação da formação ${course.title}`} autoplayMobile={page.videoAutoplay} />
              <span className="cav-live" aria-hidden="true">
                <i />
                AO VIVO
              </span>
            </div>
          )}

          <div className="cav-hero__buy">
            <a className="cav-cta cav-cta--stack" href="#oferta">
              <strong>Quero me inscrever por {priceShort}</strong>
              {(fromShort || parcel) && (
                <span>
                  {promoOn && fromShort && <s>de {fromShort}</s>}
                  {promoOn && fromShort && parcel && " · "}
                  {parcel && `ou ${parcel}`}
                </span>
              )}
            </a>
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
          <div>
            <dt>dias de garantia</dt>
            <dd>{GUARANTEE_DAYS}</dd>
          </div>
        </dl>
      </div>

      {/* ---------- caminho do sinal + problema e solução ---------- */}
      <section className="cav-sec" aria-labelledby="cav-sinal" data-track-view="problema">
        <div className="cav-wrap">
          <p className="cav-kicker">Da câmera ao YouTube</p>
          <h2 id="cav-sinal" className="cav-h2">
            Como transmitir o culto ao vivo sem travar.
          </h2>
          <div className="cav-path" aria-hidden="true">
            <span className="cav-path__line">
              <i />
            </span>
            {PATH.map((p) => (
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
        </div>
      </section>

      {/* ---------- monitor de corte com as fotos das aulas ---------- */}
      {frames.length > 0 && (
        <section className="cav-sec cav-sec--alt" aria-labelledby="cav-aulas" data-track-view="aulas">
          <div className="cav-wrap">
            <p className="cav-kicker">Por dentro das aulas</p>
            <h2 id="cav-aulas" className="cav-h2">
              Demonstrações reais na tela do OBS.
            </h2>
            <CavMonitor frames={frames} />
          </div>
        </section>
      )}

      {/* ---------- temas e módulos ---------- */}
      <section id="modulos" className="cav-sec cav-sec--full" aria-labelledby="cav-conteudo" data-track-view="modulos">
        <div className="cav-wrap">
          <p className="cav-kicker">Conteúdo</p>
          <h2 id="cav-conteudo" className="cav-h2">
            O que você aprende no curso de OBS Studio.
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
            {mods} módulos, {lessons} aulas{extra ? " e bônus de Reaper" : ""}
          </h3>
          {page.modules.map((m, i) => (
            <details key={m.title} className="cav-acc">
              <summary>
                <span className="cav-acc__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="cav-acc__title">{m.title}</span>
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
          {extra && (
            <details className="cav-acc cav-acc--bonus">
              <summary>
                <span className="cav-acc__num">BÔNUS</span>
                <span className="cav-acc__title">{v2.bonusTitle}</span>
                <span className="cav-acc__count">{moduleLessons(extra)} aulas</span>
                <Chev />
              </summary>
              <ol>
                {extra.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ol>
            </details>
          )}
        </div>
      </section>

      {/* ---------- professor ---------- */}
      {teacher && (
        <section className="cav-sec cav-sec--alt" aria-labelledby="cav-prof" data-track-view="professor">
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
              <h2 id="cav-prof">{teacher.name}</h2>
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
        <section className="cav-sec cav-sec--full" aria-labelledby="cav-aval" data-track-view="depoimentos">
          <div className="cav-wrap">
            <p className="cav-kicker">Avaliações de alunos</p>
            <h2 id="cav-aval" className="cav-h2">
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
                <figcaption>{p.name} · aluno do curso</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ---------- oferta ---------- */}
      <section id="oferta" className="cav-sec cav-sec--alt" aria-labelledby="cav-oferta" data-track-view="oferta">
        <div className="cav-offer">
          {promoOn && (
            <div className="cav-offer__promo">
              <span>{promoLabel.replace(/^Preço\s+/i, "")}</span>
              {timer}
            </div>
          )}
          <h2 id="cav-oferta">{course.title}</h2>
          <ul className="cav-offer__list">
            <li>
              <Check />
              {lessons} aulas em {mods} módulos, na tela do OBS
            </li>
            {extra && (
              <li>
                <Check />
                Bônus: {v2.bonusTitle.charAt(0).toLowerCase() + v2.bonusTitle.slice(1)}
              </li>
            )}
            {v2.offerItems.map((it) => (
              <li key={it}>
                <Check />
                {it}
              </li>
            ))}
          </ul>
          <div className="cav-offer__price">
            {promoOn && fromShort ? <s>de {fromShort}</s> : null}
            <p>
              <strong>{priceShort}</strong>
              {page.cashLabel && <span>{page.cashLabel}</span>}
            </p>
            {parcel && <span>ou {parcel} no cartão</span>}
          </div>
          <a
            className="cav-cta cav-cta--ring"
            href={buyHref}
            {...(hasLink ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            data-track="begin_checkout"
            data-track-label={course.title}
            data-track-id={course.id}
            data-track-value={price}
            data-track-location="oferta"
          >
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

      {/* ---------- perguntas e chamada final ---------- */}
      <section className="cav-sec" aria-labelledby="cav-faq" data-track-view="duvidas">
        <div className="cav-wrap">
          <p className="cav-kicker">Dúvidas</p>
          <h2 id="cav-faq" className="cav-h2">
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
          <a className="cav-cta cav-cta--final" href="#oferta">
            Quero me inscrever por {priceShort}
          </a>
        </div>
      </section>

      {/* ---------- barra fixa de compra ---------- */}
      <div className="cav-sticky">
        <p>
          {promoOn && fromShort && <s>de {fromShort}</s>}
          <strong>{priceShort}</strong>
        </p>
        <a className="cav-cta" href="#oferta">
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
