import Image from "next/image";
import CourseDiagramView from "@/components/sections/courses/CourseDiagrams";
import SalesTracking from "@/components/analytics/SalesTracking";
import UtmifyPixel from "@/components/analytics/UtmifyPixel";
import ArrowButton from "@/components/ui/ArrowButton";
import Icon, { type IconName } from "@/components/ui/Icon";
import { COMBO, COURSE_SUBTITLE, COURSES, formatInstallments, formatPrice, type Course } from "@/config/courses";
import { getInstructor } from "@/config/instructors";
import { lessonCount, moduleLessons, type SalesModule, type SalesPage } from "@/config/salesPages";
import { GUARANTEE_DAYS, LOGO_H_SRC, LOGO_H_SIZE, type SiteSettingsData } from "@/config/site";
import { resolvePrice } from "@/lib/pricing";
import "@/components/blog/blog.css";
import "@/components/sections/courses/courses.css";
import "@/components/software-page/software-page.css";
import Countdown from "./Countdown";
import ExitPopup from "./ExitPopup";
import PromoBar from "./PromoBar";
import ProblemIllo from "./ProblemIllo";
import LogoOrbit from "./LogoOrbit";
import LiveStudioArt from "./LiveStudioArt";
import StreamDeckArt from "./StreamDeckArt";
import SalesVideo from "./SalesVideo";
import { DhcpScreenIllo, TerminalIllo, TopologyIllo } from "./NetworkIllustrations";
import "./sales.css";

type Props = {
  course: Course;
  page: SalesPage;
  audience: SiteSettingsData["audience"];
  /** perfil do Instagram (do painel): vira o botão "Fale comigo no direct" */
  instagram?: string;
};

/** https://www.instagram.com/cultoemoff → https://ig.me/m/cultoemoff (abre direto a conversa no direct) */
function instagramDm(url?: string) {
  const m = url?.match(/instagram\.com\/([A-Za-z0-9._]+)/);
  return m ? `https://ig.me/m/${m[1]}` : "";
}

/** Botão para tirar dúvida no direct do Instagram (abre o app no celular). */
function DirectButton({ href, location, compact }: { href: string; location: string; compact?: boolean }) {
  return (
    <a
      className={`sp-direct${compact ? " sp-direct--compact" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-track="click_contact"
      data-track-label="Direct do Instagram"
      data-track-location={location}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </g>
      </svg>
      <span>{compact ? "Dúvida? Fale comigo no direct" : "Fale comigo no direct do Instagram"}</span>
    </a>
  );
}

/** rótulo pequeno acima do título da seção, com ícone */
export const Kicker = ({ icon, children }: { icon: IconName; children: React.ReactNode }) => (
  <p className="swp-kicker sp-kicker">
    <Icon name={icon} size={16} />
    {children}
  </p>
);

/** Página de venda de uma formação: promessa, vídeo, dores, módulos, professor, oferta com prazo, garantia e FAQ. */
export default function SalesPageView({ course, page, audience, instagram }: Props) {
  const dm = instagramDm(instagram);
  const teacher = getInstructor(course.instructor);
  // cada item de módulo é uma aula; o módulo extra fica fora da contagem
  const lessons = lessonCount(page.modules);
  const moduleFacts = `${page.modules.length} módulos · ${lessons} aulas${page.extraModule?.label ? ` + ${page.extraModule.label}` : ""}`;
  // duração total, quando os módulos trazem os minutos (ex.: "7h35 de aula")
  const totalMin = page.modules.reduce((n, m) => n + (m.minutes ?? 0), 0);
  const totalTime = totalMin > 0 ? `${Math.floor(totalMin / 60)}h${String(totalMin % 60).padStart(2, "0")} de aula` : "";
  // materiais apresentados como bônus; o que eles substituem some da lista "Inclui" para não repetir
  const bonuses = (page.materials?.items ?? []).filter((m) => m.bonus);
  const replaced = bonuses.map((m) => m.bonus?.replaces?.toLowerCase()).filter(Boolean) as string[];
  const includes = (course.includes ?? []).filter((x) => !replaced.some((r) => x.toLowerCase().includes(r)));

  // Promoção: vale enquanto o prazo não passou. Depois disso a página mostra o preço cheio.
  const { price, priceFrom, off, promo, installments } = resolvePrice(course);
  const promoOn = Boolean(promo);
  const endsAt = promo?.endsAt;

  // Botão de compra: usa o link de inscrição da formação (Hotmart).
  // Sem link ainda (pré-venda): os botões levam ao direct do Instagram ("Quero ser avisado"); sem Instagram, à oferta.
  const hasLink = Boolean(course.href);
  const preSale = !hasLink && Boolean(dm);
  const ctaHref = hasLink ? course.href! : preSale ? dm : "#oferta";
  const pitch = page.exitPitch ?? "Você está a um passo de entender a rede da sua igreja.";
  // "R$ 67" (sem centavos quando o valor é redondo), para o texto dos botões
  const priceShort = Number.isInteger(price) ? `R$ ${price}` : formatPrice(price);
  // um texto só em todos os botões (quando a página pede): "Quero por R$ 67"
  const buyLabel = page.ctaWithPrice && hasLink ? `Quero por ${priceShort}` : "";
  const ctaLabel = preSale ? "Quero ser avisado" : buyLabel || (promoOn ? "Comprar com desconto" : "Comprar agora");
  // combo: o checkout desta formação já oferece a outra como order bump
  const combo = COMBO && COMBO.main === course.id ? COMBO : null;
  const comboWith = combo ? COURSES.find((c) => c.id === combo.bump) : undefined;
  const comboNote = combo && comboWith && hasLink ? `No checkout, leve também o ${comboWith.title.split(":")[0]} por ${Number.isInteger(combo.bumpPrice) ? `R$ ${combo.bumpPrice}` : formatPrice(combo.bumpPrice)}.` : "";
  const cta = (location: string, variant: "primary" | "ghost" = "primary", label = ctaLabel) => (
    <ArrowButton
      href={ctaHref}
      variant={variant}
      external={hasLink || preSale}
      track={
        preSale
          ? { event: "join_waitlist", label: course.title, id: course.id, location }
          : { event: "begin_checkout", label: course.title, id: course.id, value: price, location }
      }
    >
      {preSale && label !== ctaLabel ? "Avise-me" : label}
    </ArrowButton>
  );
  // provas reais escritas na página têm prioridade; senão, os depoimentos do painel (quando a seção está ligada)
  // nota do aluno (só as provas reais têm); 0 = sem estrelas
  const stars = (t: object) => ("rating" in t && typeof t.rating === "number" ? Math.max(0, Math.min(5, Math.round(t.rating))) : 0);
  const testimonials = page.proofs?.length ? page.proofs : page.showTestimonials === false ? [] : (course.testimonials ?? []);
  // selos de resumo (topo e conteúdo), cada um com ícone
  const facts = (
    <>
      {page.studentsLabel && (
        <li>
          <Icon name="users" size={15} />
          {page.studentsLabel}
        </li>
      )}
      <li>
        <Icon name="play" size={15} />
        {moduleFacts}
      </li>
      {totalTime && (
        <li>
          <Icon name="clock" size={15} />
          {totalTime}
        </li>
      )}
      {/* carga horária: só aparece quando está definida (0 ou vazio = não mostra) */}
      {!totalTime && course.format.hours > 0 && (
        <li>
          <Icon name="clock" size={15} />
          {course.format.hours} horas
        </li>
      )}
      <li>
        <Icon name="infinity" size={15} />
        {course.format.access}
      </li>
      {bonuses.length > 0 && (
        <li>
          <Icon name="gift" size={15} />
          {bonuses.length} bônus
        </li>
      )}
      {course.includes?.some((x) => /certificado/i.test(x)) && (
        <li>
          <Icon name="graduation" size={15} />
          Certificado{(() => {
            const h = course.includes?.find((x) => /certificado/i.test(x))?.match(/(\d+)\s*h/i)?.[1];
            return h ? ` de ${h} h` : "";
          })()}
        </li>
      )}
      {course.includes?.some((x) => /comunidade|membros/i.test(x)) && (
        <li>
          <Icon name="message" size={15} />
          Comunidade
        </li>
      )}
    </>
  );
  const priceTag = (className = "") => (
    <p className={`sp-price ${className}`}>
      {priceFrom && (
        <span className="sp-price__from">
          de <s>{formatPrice(priceFrom)}</s> por
        </span>
      )}
      <strong>{formatPrice(price)}</strong>
      {priceFrom && <em className="sp-price__off">{off}% OFF</em>}
      {installments ? (
        <span className="sp-price__parcel">
          {page.cashLabel ? (
            <>
              {page.cashLabel} ou <b>{formatInstallments(installments)}</b> no cartão
            </>
          ) : (
            <>
              à vista ou <b>{formatInstallments(installments)}</b> no cartão
            </>
          )}
        </span>
      ) : (
        page.installmentsNote && <span className="sp-price__parcel">à vista ou {page.installmentsNote}</span>
      )}
    </p>
  );

  const SeoH1 = page.seo?.kicker ? "h1" : "p";
  const Headline = page.seo?.kicker ? "p" : "h1";
  return (
    <div className={`sp-page${page.theme ? ` sp-page--${page.theme}` : ""}`}>
      {/* ---------- faixa da promoção: fixa no topo, acima do menu ---------- */}
      {promoOn && (
        <PromoBar
          label={page.promo!.label}
          product={`Curso de ${course.title}`}
          off={off}
          endsAt={endsAt}
          href={ctaHref}
          cta={preSale ? "Quero ser avisado" : buyLabel || "Comprar agora"}
          ctaShort={preSale ? "Avise-me" : buyLabel || "Comprar"}
          external={hasLink || preSale}
          track={{ label: course.title, id: course.id, location: "faixa amarela (página do curso)", value: hasLink ? price : undefined }}
        />
      )}

      {/* ---------- topo ---------- */}
      <header
        className={`sp-hero${promoOn ? " sp-hero--promo" : ""}${page.hideVideo ? " sp-hero--novideo" : page.videoVertical ? " sp-hero--vertical" : ""}`}
      >
        {/* a página não tem o menu do site: só a marca, sem link */}
        <p className="sp-brand">
          <Image className="sp-brand__logo" src={LOGO_H_SRC} alt="Culto em Off" width={LOGO_H_SIZE.width} height={LOGO_H_SIZE.height} priority />
        </p>
        <div className="sp-hero__inner">
          <div className="sp-hero__text" id="sp-inicio">
            {/* com a linha de SEO (ex.: "Curso de OBS Studio para igrejas"), ela é o H1 da página e a frase grande
                fica como texto; o visual não muda */}
            <SeoH1 className="swp-hero__channel">
              <span aria-hidden="true" />
              {page.seo?.kicker ?? "Formação Culto em Off"}
              {course.status === "lancamento-em-breve" ? " · Lançamento em breve" : ""}
              {course.status === "inscricoes-abertas" ? " · Inscrições abertas" : ""}
            </SeoH1>
            {page.productLogo ? (
              <p className="sp-hero__course sp-hero__course--logo">
                <Image src={page.productLogo.src} alt={page.productLogo.alt} width={page.productLogo.width} height={page.productLogo.height} priority />
              </p>
            ) : (
              <p className="sp-hero__course">
                {course.title}
                {COURSE_SUBTITLE[course.id] && <small className="sp-hero__course-sub">{COURSE_SUBTITLE[course.id]}</small>}
              </p>
            )}
            <Headline className="sp-hero__title">{page.headline}</Headline>
            <p className="sp-hero__sub">{page.subheadline}</p>
            {page.heroNote && (
              <p className="sp-hero__note">
                <Icon name={page.heroNote.icon} />
                {page.heroNote.text}
              </p>
            )}
            <ul className="sp-hero__facts sp-facts--icons" aria-label="Resumo">
              {facts}
            </ul>
            <div className="sp-hero__actions">
              {cta("topo")}
              <div className="sp-hero__price">
                {promoOn && page.ctaWithPrice && <span className="sp-hero__promo">{page.promo!.label}</span>}
                {priceTag()}
                {comboNote && <span className="sp-combo-note">{comboNote}</span>}
                <span>Acesso imediato · {GUARANTEE_DAYS} dias de garantia · Compra segura pela Hotmart</span>
              </div>
            </div>
          </div>

          {/* vídeo de vendas (no celular vem primeiro; em pé, ocupa quase a tela toda) */}
          {!page.hideVideo && (
          <div
            className={`sp-video${page.videoVertical ? " sp-video--vertical" : ""}`}
            style={
              page.videoUrl && page.videoSize
                ? ({
                    "--video-ar": `${page.videoSize.width} / ${page.videoSize.height}`,
                    "--video-r": page.videoSize.width / page.videoSize.height,
                  } as React.CSSProperties)
                : undefined
            }
          >
            {!page.videoUrl && page.heroArt === "streamdeck" ? (
              <StreamDeckArt />
            ) : page.videoUrl ? (
              <SalesVideo
                src={page.videoUrl}
                poster={page.videoPoster}
                vertical={page.videoVertical}
                title={`Apresentação da formação ${course.title}`}
                autoplayMobile={page.videoAutoplay}
              />
            ) : (
              <div className="sp-video__placeholder" role="img" aria-label="Vídeo de apresentação em breve">
                <div className="sp-video__diagram" aria-hidden="true">
                  <CourseDiagramView type={course.diagram} variant="simple" />
                </div>
                <span className="sp-video__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="sp-video__label">Vídeo de apresentação em breve</span>
              </div>
            )}
            {/* aviso de que a página continua (só no celular, com o vídeo em pé) */}
            {page.videoVertical && (
              <a className="sp-scrollcue" href="#sp-inicio">
                <span>Role para saber mais</span>
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
          )}
        </div>
      </header>

      {/* ---------- faixa de confiança: nota, acesso vitalício e garantia ---------- */}
      {page.trust && (
        <div className="sp-trust" aria-label="Por que comprar com segurança">
          <ul className="sp-trust__list">
            <li>
              <b className="sp-trust__star" aria-hidden="true">★</b>
              <strong>{page.trust.rating}</strong>
              <span>nota dos alunos</span>
            </li>
            <li>
              <Icon name="infinity" size={22} />
              <strong>Vitalício</strong>
              <span>acesso às aulas</span>
            </li>
            <li>
              <Icon name="shield" size={22} />
              <strong>{GUARANTEE_DAYS} dias</strong>
              <span>de garantia</span>
            </li>
          </ul>
        </div>
      )}

      {/* ---------- o que você vai aprender: promessa simples + temas ---------- */}
      {page.learn && (
        <section className="sp-section sp-section--ink sp-learn" aria-labelledby="sp-learn">
          <div className="sp-section__inner">
            <Kicker icon="book">O que você vai aprender</Kicker>
            <h2 id="sp-learn" className="swp-title">
              {page.learn.title}
            </h2>
            <ul className="sp-learn__list">
              {page.learn.items.map((t) => (
                <li key={t}>
                  <Icon name="check" size={16} />
                  {t}
                </li>
              ))}
              {page.learn.bonus && (
                <li className="sp-learn__bonus">
                  <Icon name="gift" size={16} />
                  {page.learn.bonus}
                </li>
              )}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- prova / autoridade rápida ---------- */}
      {page.showProof !== false && (
      <div className="sp-proof" aria-label="Números do Culto em Off">
        <ul className="sp-proof__list">
          {audience.stats.slice(0, 2).map((s, k) => (
            <li key={s.label}>
              <Icon name={k === 0 ? "eye" : "monitorPlay"} size={22} />
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
          <li>
            <Icon name="book" size={22} />
            <strong>{lessons} aulas</strong>
            <span>em {page.modules.length} módulos</span>
          </li>
          <li>
            <Icon name="shield" size={22} />
            <strong>{GUARANTEE_DAYS} dias</strong>
            <span>de garantia</span>
          </li>
        </ul>
      </div>
      )}

      {/* ---------- promessas em destaque ---------- */}
      {page.highlights && page.highlights.length > 0 && (
        <section className="sp-highlights" aria-label="O que muda na sua igreja">
          <ul className="sp-highlights__list">
            {page.highlights.map((h, k) => (
              <li key={h.title} className="sp-highlight" data-reveal style={{ "--i": k } as React.CSSProperties}>
                <span className="sp-highlight__icon">
                  <Icon name={h.icon} size={28} />
                </span>
                <div>
                  <h2 className="sp-highlight__title">{h.title}</h2>
                  <p className="sp-highlight__text">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- o problema e o que muda (hoje × depois da formação) ---------- */}
      {page.showCompare !== false && (
      <section className="sp-section sp-section--mist" aria-labelledby="sp-dores">
        <div className="sp-section__inner">
          <Kicker icon="eye">Você se reconhece?</Kicker>
          <h2 id="sp-dores" className="swp-title">
            Se alguma dessas situações já aconteceu no seu culto, esta formação é para você.
          </h2>
          <ul className="sp-pcards">
            {page.compare.map((c, k) => (
              <li key={c.before} className="sp-pcard" data-reveal style={{ "--i": k } as React.CSSProperties}>
                <div className="sp-pcard__art" data-anim>{c.illo ? <ProblemIllo name={c.illo} /> : c.icon && <Icon name={c.icon} size={40} />}</div>
                <div className="sp-pcard__body">
                  <p className="sp-pcard__before">
                    <span className="sp-pcard__label">
                      <Icon name="x" size={14} />
                      Hoje
                    </span>
                    {c.before}
                  </p>
                  <p className="sp-pcard__after">
                    <span className="sp-pcard__label">
                      <Icon name="check" size={14} />
                      Depois da formação
                    </span>
                    {c.after}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className="sp-center-cta">{cta("antes e depois")}</div>
        </div>
      </section>
      )}

      {/* ---------- o que a formação controla ---------- */}
      {page.integrations && (
        <section className="sp-section sp-section--ink" aria-labelledby="sp-integra">
          <div className="sp-section__inner">
            {page.integrations.orbit ? (
              <LogoOrbit logos={page.integrations.orbit}>
                <Kicker icon="zap">{page.integrations.kicker ?? "Um painel, tudo junto"}</Kicker>
                <h2 id="sp-integra" className="swp-title">
                  {page.integrations.title}
                </h2>
              </LogoOrbit>
            ) : (
              <>
                <Kicker icon="zap">{page.integrations.kicker ?? "Um painel, tudo junto"}</Kicker>
                <h2 id="sp-integra" className="swp-title">
                  {page.integrations.title}
                </h2>
              </>
            )}
            <div className={page.integrations.art ? "sp-integra__layout" : undefined}>
            {page.integrations.art === "streamdeck" && <StreamDeckArt />}
            {page.integrations.art === "live" && <LiveStudioArt />}
            <ul className="sp-integra">
              {page.integrations.items.map((it, k) => (
                <li key={it.name} data-reveal style={{ "--i": k % 4 } as React.CSSProperties}>
                  <span className="sp-integra__icon">
                    <Icon name={it.icon} size={26} />
                  </span>
                  <strong>{it.name}</strong>
                  <span>{it.what}</span>
                </li>
              ))}
            </ul>
            </div>
            {page.integrations.note && <p className="sp-integra__note">{page.integrations.note}</p>}
          </div>
        </section>
      )}

      {/* ---------- versículo ---------- */}
      {page.verse && (
        <aside className="sp-verse" aria-label="Versículo">
          <blockquote>
            <p>“{page.verse.text}”</p>
            <cite>{page.verse.ref}</cite>
          </blockquote>
          {page.verse.note && <p className="sp-verse__note">{page.verse.note}</p>}
        </aside>
      )}

      {/* ---------- depoimentos (só aparecem quando há depoimentos reais cadastrados no painel) ---------- */}
      {testimonials.length > 0 && (
        <section className="sp-section sp-section--paper" aria-labelledby="sp-depoimentos" data-track-view="depoimentos">
          <div className="sp-section__inner">
            <Kicker icon="quote">{page.proofs?.length ? "Provas reais" : "Quem já fez"}</Kicker>
            <h2 id="sp-depoimentos" className="swp-title">
              O que os alunos dizem.
            </h2>
            <ul className="sp-quotes">
              {testimonials.map((t, i) => (
                <li key={`${t.name}-${i}`} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                  <blockquote>
                    {stars(t) > 0 && (
                      <p className="sp-quotes__stars" aria-label={`Nota ${stars(t)} de 5`}>
                        {Array.from({ length: 5 }, (_, k) => (
                          <svg key={k} viewBox="0 0 20 20" aria-hidden="true" className={k < stars(t) ? "is-on" : ""}>
                            <path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" />
                          </svg>
                        ))}
                      </p>
                    )}
                    {t.title && <p className="sp-quotes__title">“{t.title}”</p>}
                    <p>{t.text}</p>
                  </blockquote>
                  <p className="sp-quotes__who">
                    <span className="sp-quotes__avatar" aria-hidden="true">
                      {t.name.trim().charAt(0).toUpperCase()}
                    </span>
                    <span>
                      <strong>{t.name}</strong>
                      {t.role && <span>{t.role}</span>}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- por dentro das aulas (frames reais; sem eles, ilustrações) ---------- */}
      {page.inside && (
        <section className="sp-section sp-section--ink" aria-labelledby="sp-inside">
          <div className="sp-section__inner">
            <Kicker icon="monitorPlay">Por dentro das aulas</Kicker>
            <h2 id="sp-inside" className="swp-title">
              {page.inside.title}
            </h2>
            {page.inside.frames && page.inside.frames.length > 0 ? (
              <div className="sp-inside__layout sp-inside__layout--frames">
                {page.inside.frames.map((f, k) => (
                  <figure
                    key={f.src || f.title}
                    className="sp-inside__card sp-inside__frame"
                    data-reveal
                    style={{ "--i": k } as React.CSSProperties}
                  >
                    {f.src ? (
                      <Image
                        src={f.src}
                        alt={f.alt}
                        width={f.width}
                        height={f.height}
                        sizes="(min-width: 1200px) 560px, (min-width: 700px) 50vw, 100vw"
                      />
                    ) : (
                      <span className="sp-frame-soon" role="img" aria-label={`${f.title}: imagem da aula em breve`}>
                        {f.icon && <Icon name={f.icon} size={40} />}
                        <span>Imagem da aula em breve</span>
                      </span>
                    )}
                    <figcaption>
                      <strong>
                        {f.icon && <Icon name={f.icon} size={18} />}
                        {f.title}
                      </strong>
                      {f.text}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
            <div className="sp-inside__layout">
            <figure className="sp-inside__topo" data-anim>
              <TopologyIllo />
              <figcaption>{page.inside.topology}</figcaption>
            </figure>
            <div className="sp-inside__grid">
              <figure className="sp-inside__card" data-reveal data-anim>
                <div className="sp-inside__crop">
                  <DhcpScreenIllo />
                </div>
                <figcaption>
                  <strong>{page.inside.dhcp.title}</strong>
                  {page.inside.dhcp.text}
                </figcaption>
              </figure>
              <figure className="sp-inside__card" data-reveal data-anim style={{ "--i": 1 } as React.CSSProperties}>
                <div className="sp-inside__crop">
                  <TerminalIllo />
                </div>
                <figcaption>
                  <strong>{page.inside.terminal.title}</strong>
                  {page.inside.terminal.text}
                </figcaption>
              </figure>
            </div>
            </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- módulos ---------- */}
      <section id="modulos" className="sp-section sp-section--mist" aria-labelledby="sp-modulos" data-track-view="modulos">
        <div className="sp-section__inner">
          <Kicker icon="book">Conteúdo</Kicker>
          <h2 id="sp-modulos" className="swp-title">
            {page.modules.length} módulos, {lessons} aulas{page.extraModule?.label ? ` + ${page.extraModule.label}` : ""}.
          </h2>
          <ul className="sp-hero__facts sp-facts--modules sp-facts--icons" aria-label="Formato">
            {facts}
          </ul>
          <ol className="sp-modules">
            {page.modules.map((m, i) => (
              <ModuleItem key={m.title} m={m} num={String(i + 1).padStart(2, "0")} star={Boolean(page.capstone) && (page.modules.some((x) => x.tag?.startsWith("Projeto")) ? Boolean(m.tag?.startsWith("Projeto")) : i === page.modules.length - 1)} open={i === 0} />
            ))}
            {page.extraModule && (
              <ModuleItem m={page.extraModule} num="+" extra note={page.extraModule.note} />
            )}
          </ol>

          {/* projeto prático do último módulo, em destaque dentro do conteúdo */}
          {page.capstone && (
            <div className="sp-capstone sp-capstone--card">
              <div>
                <p className="sp-capstone__badge">
                  <span aria-hidden="true" />
                  {page.capstone.badge}
                </p>
                <h3 className="swp-title">{page.capstone.title}</h3>
                <p className="swp-lead">{page.capstone.text}</p>
              </div>
              <ol className="sp-chain" aria-label="O que entra em operação na aula prática">
                {page.capstone.chain.map((c, k) => (
                  <li key={c.name} data-reveal style={{ "--i": k } as React.CSSProperties}>
                    <span className="sp-chain__num">{k + 1}</span>
                    <span className="sp-chain__name">{c.name}</span>
                    <span className="sp-chain__what">{c.what}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <div className="sp-center-cta">{cta("módulos")}</div>
        </div>
      </section>

      {/* ---------- além das aulas: comunidade e atualizações ---------- */}
      {page.extras && (
        <section className="sp-section sp-section--ink" aria-labelledby="sp-extras" data-track-view="comunidade">
          <div className="sp-section__inner">
            <Kicker icon="users">Além das aulas</Kicker>
            <h2 id="sp-extras" className="swp-title">
              {page.extras.title}
            </h2>
            <ul className="sp-extras">
              {page.extras.items.map((x, k) => (
                <li key={x.title} className="sp-extra" data-reveal style={{ "--i": k } as React.CSSProperties}>
                  <div className={`sp-extra__art sp-extra__art--${x.art}`} data-anim aria-hidden="true">
                    {x.art === "community" ? (
                      <>
                        <span className="xa-msg xa-msg--1"><i /><b /><b /></span>
                        <span className="xa-msg xa-msg--2 xa-msg--me"><b /><b /><i /></span>
                        <span className="xa-msg xa-msg--3"><i /><b /><b /></span>
                        <span className="xa-typing"><i /><i /><i /></span>
                      </>
                    ) : x.timeline ? (
                      <div className="xa-tl" style={{ "--steps": x.timeline.length } as React.CSSProperties}>
                        {x.timeline.map((t, j) => (
                          <span key={t.label} className={`xa-tl__step${t.done ? " is-done" : " is-next"}`}>
                            {j > 0 && <span className={`xa-tl__seg${t.done ? " is-done" : ""}`} />}
                            <i>{t.done && <Icon name="check" size={12} />}</i>
                            <b>{t.label}</b>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <>
                        <span className="xa-line" />
                        {["Lançamento", "Novas aulas", "Atualizações", "Mais aulas"].map((t, j) => (
                          <span key={t} className={`xa-step xa-step--${j + 1}`}>
                            <i />
                            {t}
                          </span>
                        ))}
                      </>
                    )}
                  </div>
                  <div className="sp-extra__body">
                    <p className="sp-extra__tag">
                      <Icon name={x.art === "community" ? "message" : "refresh"} size={14} />
                      {x.tag}
                    </p>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- materiais inclusos (apostila, planilha) ---------- */}
      {page.materials && !page.materials.hideSection && (
        <section className="sp-section sp-section--ink" aria-labelledby="sp-materiais" data-track-view="materiais">
          <div className="sp-section__inner">
            <Kicker icon="gift">{page.materials.kicker ?? "Materiais inclusos"}</Kicker>
            <h2 id="sp-materiais" className="swp-title">
              {page.materials.title}
            </h2>
            <p className="swp-lead">{page.materials.lead}</p>
            <ul className="sp-materials">
              {page.materials.items.map((m, i) => (
                <li key={m.title} className={m.image ? "" : "sp-materials__item--text"} data-reveal style={{ "--i": i } as React.CSSProperties}>
                  {m.image && (
                    <span className="sp-materials__img">
                      <Image src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} sizes="(max-width: 760px) 92vw, 560px" />
                    </span>
                  )}
                  <div>
                    <p className="sp-materials__tag">
                      {m.icon && <Icon name={m.icon} size={16} />}
                      {m.tag}
                    </p>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- para quem é (pode ser escondida: o conteúdo vai para o FAQ) ---------- */}
      {page.showForWho !== false && (
      <section className="sp-section sp-section--paper" aria-labelledby="sp-quem">
        <div className="sp-section__inner sp-fit">
          <div>
            <Kicker icon="userCheck">Para quem é</Kicker>
            <h2 id="sp-quem" className="swp-title">
              Para quem serve na técnica.
            </h2>
            <ul className="sp-checks sp-checks--icons">
              {page.forWho.map((w) => (
                <li key={w.text}>
                  <span className="sp-checks__icon">
                    <Icon name={w.icon} size={18} />
                  </span>
                  {w.text}
                </li>
              ))}
            </ul>
            <ul className="sp-checks sp-checks--no sp-checks--icons">
              {page.notForWho.map((w) => (
                <li key={w}>
                  <span className="sp-checks__icon">
                    <Icon name="x" size={18} />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      )}

      {/* ---------- oferta ---------- */}
      <section id="oferta" className="sp-section sp-offer" aria-labelledby="sp-oferta" data-track-view="oferta">
        <div className="sp-section__inner sp-offer__intro">
          <Kicker icon="tag">Vale a pena?</Kicker>
          <h2 id="sp-oferta" className="swp-title">
            {page.value.title}
          </h2>
          <p className="swp-lead">{page.value.text}</p>
        </div>
        <div className="sp-section__inner sp-offer__layout">
          <div className="sp-offer__box">
            <p className="swp-kicker">O que você leva</p>
            <h3 className="sp-offer__title">{course.title}</h3>
            <ul className="sp-checks sp-checks--icons">
              <li>
                <span className="sp-checks__icon">
                  <Icon name="play" size={18} />
                </span>
                {lessons} videoaulas em {page.modules.length} módulos
                {course.format.hours > 0 ? ` (${course.format.hours} horas)` : ""}
                {page.extraModule?.label ? ` + ${page.extraModule.label}` : ""}
              </li>
              {page.modules.some((m) => m.tag) && (
                <li>
                  <span className="sp-checks__icon">
                    <Icon name="wrench" size={18} />
                  </span>
                  {page.modules.some((m) => m.tag?.startsWith("Projeto")) ? "Aulas práticas e projeto final" : "Aulas práticas"}
                </li>
              )}
              {includes.map((i) => (
                <li key={i}>
                  <span className="sp-checks__icon">
                    <Icon name={/certificado/i.test(i) ? "graduation" : /comunidade|membros|dúvida/i.test(i) ? "message" : /atualiza|novas aulas/i.test(i) ? "refresh" : "check"} size={18} />
                  </span>
                  {/^área de membros/i.test(i) ? "Área de membros e comunidade de alunos" : i}
                </li>
              ))}
              <li>
                <span className="sp-checks__icon">
                  <Icon name="infinity" size={18} />
                </span>
                {course.format.access}, no computador ou celular
              </li>
              <li>
                <span className="sp-checks__icon">
                  <Icon name="shield" size={18} />
                </span>
                {GUARANTEE_DAYS} dias de garantia
              </li>
            </ul>
            {bonuses.length > 0 && (
              <>
                <p className="sp-bonus__title">Bônus inclusos</p>
                <ul className="sp-checks sp-bonus">
                  {bonuses.map((m, k) => (
                    <li key={m.title}>
                      <Icon name={m.icon ?? "gift"} size={18} className="sp-bonus__icon" />
                      <em className="sp-bonus__tag">Bônus {k + 1}</em>
                      {m.bonus?.line}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="sp-guarantee">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 3 5 6v5c0 4.4 3 8.3 7 10 4-1.7 7-5.6 7-10V6z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p>
                <strong>Risco zero:</strong> não gostou em {GUARANTEE_DAYS} dias? Devolvemos 100%.
              </p>
            </div>
          </div>

          <div className={`sp-buy${promoOn ? " sp-buy--promo" : ""}`}>
            {promoOn && <p className="sp-buy__label">{page.promo!.label}</p>}
            {/* sem prazo, o selo acima (ex.: "Preço Black November") já diz tudo: não repete o título */}
            {(!promoOn || endsAt) && <p className="sp-buy__title">{promoOn ? "Preço promocional por tempo limitado" : "Investimento"}</p>}
            {priceTag("sp-price--big")}
            {comboNote && <p className="sp-combo-note sp-combo-note--buy">{comboNote}</p>}
            <p className="sp-buy__note">{installments ? "acesso imediato após a confirmação do pagamento" : "pagamento único · acesso imediato"}</p>
            {endsAt && (
              <div className="sp-buy__timer">
                <span>A promoção termina em</span>
                <Countdown endsAt={endsAt} />
                <small>
                  Quando o contador zerar, o preço volta para <strong>{formatPrice(priceFrom!)}</strong>.
                </small>
              </div>
            )}
            <div className="sp-buy__cta">{cta("oferta")}</div>
            {page.seals && (
              <ul className="sp-seals" aria-label="Garantias">
                <li>
                  <Icon name="shield" size={22} />
                  <span>
                    <strong>{GUARANTEE_DAYS} dias</strong> de garantia
                  </span>
                </li>
                {course.includes?.some((x) => /certificado/i.test(x)) && (
                  <li>
                    <Icon name="graduation" size={22} />
                    <span>
                      <strong>Certificado</strong> de conclusão
                    </span>
                  </li>
                )}
              </ul>
            )}
            <p className="sp-buy__safe">
              <Icon name="lock" size={16} />
              Compra segura pela Hotmart · {GUARANTEE_DAYS} dias de garantia
            </p>
            {/* botão de dúvida no direct: só na pré-venda (com venda aberta, as conversas não viravam compra; pedido do Jonas em 08/11/2026) */}
            {dm && !hasLink && <DirectButton href={dm} location="oferta" compact />}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="sp-section sp-section--mist" aria-labelledby="sp-faq" data-track-view="duvidas">
        <div className="sp-section__inner sp-faq">
          {/* título em cima, ocupando a largura toda: professor e perguntas começam na mesma linha */}
          <div className="sp-faq__head">
            <Kicker icon="help">Dúvidas</Kicker>
            <h2 id="sp-faq" className="swp-title">
              Perguntas frequentes.
            </h2>
          </div>
          <div className="sp-faq__side">
            {teacher && (
            <aside className="sp-fit__teacher" aria-labelledby="sp-prof">
              {teacher.photoScene ? (
                <span className="sp-fit__scene">
                  <Image src={teacher.photoScene} alt={`${teacher.name} na mesa de som`} fill sizes="(max-width: 960px) 92vw, 400px" />
                </span>
              ) : (
                <span className="sp-teacher__photo">
                  <Image src={teacher.photo} alt={`Foto de ${teacher.name}`} fill sizes="120px" />
                </span>
              )}
              <Kicker icon="graduation">Seu professor</Kicker>
              <h3 id="sp-prof">{teacher.name}</h3>
              <p className="sp-teacher__role">{teacher.role}</p>
              <p>{teacher.bio}</p>
            </aside>
            )}
            {dm && !hasLink && (
              <div className="sp-direct-box">
                <p>Ficou com dúvida? Me chama no direct.</p>
                <DirectButton href={dm} location="duvidas" />
              </div>
            )}
          </div>
          <div className="sp-faq__list">
            {page.faq.map((f) => (
              <details key={f.question} className="sp-faq__item">
                <summary>
                  <Icon name="help" size={18} className="sp-faq__icon" />
                  <span>{f.question}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- formação que complementa esta ---------- */}
      {page.complement && (
        <section className="sp-section sp-section--ink" aria-labelledby="sp-complemento" data-track-view="complemento">
          <div className="sp-section__inner">
            <article className="sp-complement" data-reveal>
              <div className="sp-complement__text">
                <Kicker icon="network">{page.complement.kicker}</Kicker>
                <h2 id="sp-complemento" className="swp-title">
                  {page.complement.title}
                </h2>
                <p className="swp-lead">{page.complement.text}</p>
                <ul className="sp-complement__points">
                  {page.complement.points.map((pt) => (
                    <li key={pt}>
                      <Icon name="check" size={16} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                className="btn btn--ghost sp-complement__cta"
                href={page.complement.href}
                data-track="select_content"
                data-track-label={page.complement.title}
                data-track-location="complemento"
              >
                {page.complement.cta}
                <Icon name="play" size={14} />
              </a>
            </article>
          </div>
        </section>
      )}

      {/* ---------- CTA final ---------- */}
      <section className="sp-final" aria-labelledby="sp-final" data-track-view="final">
        <div className="sp-section__inner">
          <h2 id="sp-final" className="swp-title">
            {page.finalTitle}
          </h2>
          <p className="swp-lead">
            {course.title} {priceFrom ? `de ${formatPrice(priceFrom)} por ${formatPrice(price)}` : `por ${formatPrice(price)}`}, com{" "}
            {GUARANTEE_DAYS} dias de garantia.
          </p>
          {page.finalNote && <p className="sp-final__note">{page.finalNote}</p>}
          {endsAt && (
            <div className="sp-final__timer">
              <span>Preço de lançamento termina em</span>
              <Countdown endsAt={endsAt} />
            </div>
          )}
          <div className="sp-final__cta">{cta("final")}</div>
        </div>
      </section>

      {/* ---------- barra fixa (celular) ---------- */}
      {page.stickyLabel && hasLink ? (
        // só o botão, na largura toda: "R$ 67 • Quero me inscrever"
        <div className="sp-sticky sp-sticky--full">{cta("barra do celular", "primary", `${priceShort} • ${page.stickyLabel}`)}</div>
      ) : (
        <div className="sp-sticky">
          <p>
            <strong>
              {priceFrom && <s>{formatPrice(priceFrom)}</s>} {formatPrice(price)}
            </strong>
            <span>{endsAt ? <>acaba em <Countdown endsAt={endsAt} variant="inline" /></> : `${GUARANTEE_DAYS} dias de garantia`}</span>
          </p>
          {cta("barra do celular", "primary", buyLabel || "Comprar")}
        </div>
      )}

      {/* ---------- aviso ao sair da página ---------- */}
      {promoOn && (
        <ExitPopup
          id={course.id}
          productName={course.title}
          itemId={course.id}
          value={hasLink ? price : undefined}
          badge={page.promo!.label}
          title={
            preSale
              ? "Espere! Quer ser avisado no lançamento?"
              : endsAt
                ? "Espere! O preço de lançamento não vai durar."
                : `Espere! Você ainda tem ${off}% de desconto.`
          }
          text={
            preSale
              ? `${pitch} Me chame no direct e eu te aviso assim que abrir, com o preço de lançamento.`
              : endsAt
                ? `${pitch} Garanta agora ${off}% de desconto antes que o prazo acabe.`
                : `${pitch} Garanta agora o preço de lançamento, com ${GUARANTEE_DAYS} dias de garantia.`
          }
          priceFrom={formatPrice(priceFrom!)}
          price={formatPrice(price)}
          endsAt={preSale ? undefined : endsAt}
          ctaHref={ctaHref}
          ctaLabel={preSale ? "Quero ser avisado" : buyLabel || "Quero aproveitar o desconto"}
          external={hasLink || preSale}
          trackEvent={preSale ? "join_waitlist" : undefined}
          location={preSale ? "popup de saída (pré-venda)" : undefined}
        />
      )}

      {/* medição da página (Google Analytics): não mostra nada na tela */}
      <SalesTracking itemId={course.id} name={course.title} value={price} />
      {page.utmifyPixelId && <UtmifyPixel pixelId={page.utmifyPixelId} />}
    </div>
  );
}

/** um módulo da lista (acordeão), com a contagem de aulas no título */
export function ModuleItem({ m, num, star, open, extra, note }: { m: SalesModule; num: string; star?: boolean; open?: boolean; extra?: boolean; note?: string }) {
  const cls = `sp-module${star ? " sp-module--star" : ""}${extra ? " sp-module--extra" : ""}`;
  return (
    <li>
      <details className={cls} open={open}>
        <summary>
          <span className="sp-module__num">{num}</span>
          {m.icon && (
            <span className="sp-module__icon">
              <Icon name={m.icon} size={20} />
            </span>
          )}
          <span className="sp-module__title">
            {m.title}
            <small className="sp-module__count">
              {moduleLessons(m)} aulas{m.minutes ? ` · ${m.minutes} min` : ""}{note ? ` · ${note}` : ""}
            </small>
            {m.tag && <em className={`sp-module__tag${/^(Projeto|Módulo extra|Bônus)/.test(m.tag) ? " sp-module__tag--project" : ""}`}>{m.tag}</em>}
          </span>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>
        {m.items.length > 0 ? (
          <ol className="sp-module__lessons">
            {m.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ol>
        ) : (
          <p className="sp-module__soon">Os títulos das aulas deste módulo saem em breve.</p>
        )}
      </details>
    </li>
  );
}
