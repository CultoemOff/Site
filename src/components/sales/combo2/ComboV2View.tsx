import Image from "next/image";
import SalesTracking from "@/components/analytics/SalesTracking";
import UtmifyPixel from "@/components/analytics/UtmifyPixel";
import { COMBO_PAGE } from "@/config/comboPage";
import { COURSE_SUBTITLE, formatPrice, type Course } from "@/config/courses";
import { getInstructor } from "@/config/instructors";
import { lessonCount, moduleLessons, type SalesPage } from "@/config/salesPages";
import { XmasHat, XmasManger, XmasSeal } from "@/components/ui/Xmas";
import { GUARANTEE_DAYS, LOGO_H_SIZE, LOGO_H_SRC, XMAS } from "@/config/site";
import { resolvePageV2Price } from "@/lib/pricing";
import ExitPopup from "../ExitPopup";
import SalesVideo from "../SalesVideo";
import CavCountUp from "../cav/CavCountUp";
import CavMonitor from "../cav/CavMonitor";
import { Chev, Star } from "../cav/parts";
import ComboPlans, { type ComboPlan } from "./ComboPlans";
import ComboTabs, { type ComboTab } from "./ComboTabs";
import "../sales.css";
import "../cav/cav.css";
import "./combo2.css";

/**
 * Página nova do combo (layout v2, pacote do Jonas de 01/12/2026): fundo claro com cartões escuros, seletor de oferta
 * (combo, só OBS, só Redes), recibo "faça a conta", abas com os módulos dos dois cursos e três bônus.
 * Preços: combo em COMBO_PAGE.price e cada curso no preço dele (promocionais, sem prazo e sem contagem).
 * Os botões "Quero os dois" vão direto ao checkout do combo; o botão da oferta vai ao checkout da opção escolhida.
 */

type Item = { course: Course; page: SalesPage };

/** "R$ 98" em vez de "R$ 98,00" quando o valor é redondo */
const money = (n: number) => (Number.isInteger(n) ? `R$\u00a0${n}` : formatPrice(n));

/** caminho da live: cada elo na cor do curso que o ensina (obs = amarelo, net = azul) */
const PATH: { label: string; tone: "obs" | "net"; d: React.ReactNode }[] = [
  {
    label: "Câmeras",
    tone: "obs",
    d: (
      <>
        <rect x="3" y="7" width="12" height="10" rx="2" />
        <path d="m15 11 6-3v8l-6-3" />
      </>
    ),
  },
  {
    label: "Switch e Wi-Fi",
    tone: "net",
    d: (
      <>
        <rect x="2.5" y="12" width="19" height="7" rx="2" />
        <path d="M6.5 15.5h.01M10 15.5h.01M8 8.5a6 6 0 0 1 8 0M10.3 10.6a2.6 2.6 0 0 1 3.4 0" />
      </>
    ),
  },
  {
    label: "OBS Studio",
    tone: "obs",
    d: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M10 9v4l4-2z" />
      </>
    ),
  },
  {
    label: "Internet",
    tone: "net",
    d: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
      </>
    ),
  },
  {
    label: "YouTube",
    tone: "obs",
    d: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.5 5 2.5-5 2.5z" />
      </>
    ),
  },
];

const FAQ = [
  { q: "Como funciona a compra?", a: "Um pagamento só, e você recebe o acesso aos dois cursos. Cada curso também é vendido separado." },
  { q: "Preciso saber alguma coisa antes?", a: "Não. Os dois começam do zero, com exemplos reais de culto." },
  {
    q: "Em que ordem eu faço?",
    a: "Como preferir. A maioria começa pelo OBS Studio para Igrejas, para colocar a live no ar, e segue para o Redes.",
  },
  { q: "Tem certificado?", a: "Sim, um para cada curso concluído." },
  { q: "Quanto tempo de acesso eu tenho?", a: "Acesso vitalício aos dois cursos, com as aulas novas." },
  { q: "E se eu não gostar?", a: `Você tem ${GUARANTEE_DAYS} dias de garantia, com reembolso de 100%.` },
];

export default function ComboV2View({ main, bump }: { main: Item; bump: Item }) {
  const teacher = getInstructor(main.course.instructor);
  const pa = resolvePageV2Price(main.course, main.page).price;
  const pb = resolvePageV2Price(bump.course, bump.page).price;
  const fa = main.course.priceFrom ?? main.course.price;
  const fb = bump.course.priceFrom ?? bump.course.price;
  const pc = COMBO_PAGE.price;
  const full = fa + fb;
  const sum = pa + pb;
  const lessonsA = lessonCount(main.page.modules);
  const lessonsB = lessonCount(bump.page.modules);
  const lessons = lessonsA + lessonsB;
  const mods = main.page.modules.length + bump.page.modules.length;
  const rating = Number(main.page.trust?.rating ?? bump.page.trust?.rating ?? 0);
  const ratingTxt = rating ? String(rating).replace(".", ",") : "";
  const comboHref = COMBO_PAGE.checkoutUrl;
  const nameA = main.course.title.split(":")[0];
  const nameB = bump.course.title.split(":")[0];
  const comboName = `Combo ${nameA} + ${nameB}`;

  // botões "Quero os dois": direto ao checkout do combo
  const buyCombo = (location: string) => ({
    href: comboHref,
    target: "_blank",
    rel: "noopener noreferrer",
    "data-track": "begin_checkout",
    "data-track-label": comboName,
    "data-track-id": COMBO_PAGE.slug,
    "data-track-value": pc,
    "data-track-location": location,
  });

  // abas: módulos de cada curso, com o bônus do OBS como último item
  const extra = main.page.extraModule;
  const tabs: ComboTab[] = [
    {
      id: "obs",
      label: "OBS Studio",
      sub: `${lessonsA} AULAS`,
      tone: "obs",
      title: main.course.title,
      subtitle: COURSE_SUBTITLE[main.course.id] ?? "",
      line: "Monte e opere a live do culto no OBS Studio: câmeras, áudio, cenas, letras e PTZ.",
      modules: [
        ...main.page.modules.map((m, i) => ({ num: String(i + 1).padStart(2, "0"), title: m.title, count: moduleLessons(m), items: m.items })),
        ...(extra
          ? [
              {
                num: String(main.page.modules.length + 1).padStart(2, "0"),
                title: `Bônus: ${main.page.v2?.bonusTitle ?? extra.title}`,
                count: moduleLessons(extra),
                items: extra.items,
              },
            ]
          : []),
      ],
    },
    {
      id: "redes",
      label: "Redes",
      sub: `${lessonsB} AULAS`,
      tone: "net",
      title: bump.course.title,
      subtitle: "Wi-Fi, NDI e câmeras PTZ",
      line: "Entenda a rede por trás da câmera, da mesa e da live: IP, Wi-Fi, NDI e roteador.",
      modules: bump.page.modules.map((m, i) => ({
        num: String(i + 1).padStart(2, "0"),
        title: m.tag === "Projeto final" && !/projeto final/i.test(m.title) ? `${m.title} (projeto final)` : m.title,
        count: moduleLessons(m),
        items: m.items,
      })),
    },
  ];

  // monitor: duas fotos de cada curso, intercaladas
  const fr = (it: Item, i: number, tag: string) => {
    const f = it.page.inside?.frames?.[i];
    return f?.src ? { src: f.src, alt: f.alt, title: f.title, text: it.page.v2?.frameTexts[i] ?? f.text, tag } : null;
  };
  const frames = [fr(main, 1, "OBS"), fr(bump, 0, "REDE"), fr(main, 3, "OBS"), fr(bump, 3, "REDE")].filter(
    (f): f is NonNullable<typeof f> => f !== null,
  );
  if (frames[1]) frames[1] = { ...frames[1], text: "Cada conceito de rede vira um desenho simples." };

  // bônus com imagem (cola do técnico e planilha) do Redes
  const bonusImgs = (bump.page.materials?.items ?? []).filter((m) => m.image);

  // avaliações: as três do combo (COMBO_PAGE.proofTitles), com o título curto da página nova de cada curso
  const proofs = COMBO_PAGE.proofTitles
    .map((t) => {
      for (const it of [main, bump]) {
        const p = it.page.proofs?.find((x) => x.title === t);
        if (p) return { ...p, short: it.page.v2?.proofTitles[p.name] ?? p.title, course: it.course.title.split(":")[0] };
      }
      return null;
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  const plans: ComboPlan[] = [
    {
      id: "combo",
      label: "Combo: os dois cursos",
      sub: `${lessons} aulas · 2 certificados`,
      price: pc,
      full,
      href: comboHref,
      cta: `Quero os dois por ${money(pc)}`,
      best: true,
      trackId: COMBO_PAGE.slug,
      trackLabel: comboName,
      inc: [
        `${lessons} aulas em ${mods} módulos`,
        "Bônus: Reaper, cola do técnico e planilha da rede",
        "2 certificados de conclusão",
        "Comunidade de alunos",
        "Acesso vitalício, no computador ou celular",
      ],
    },
    {
      id: "obs",
      label: `Só ${nameA}`,
      sub: `${lessonsA} aulas · 1 certificado`,
      price: pa,
      full: fa,
      href: main.course.href ?? comboHref,
      cta: `Quero só o OBS Studio por ${money(pa)}`,
      trackId: main.course.id,
      trackLabel: main.course.title,
      inc: [
        `${lessonsA} aulas em ${main.page.modules.length} módulos`,
        "Bônus: o áudio da live no Reaper",
        "Certificado de conclusão",
        "Comunidade de alunos",
        "Acesso vitalício, no computador ou celular",
      ],
    },
    {
      id: "redes",
      label: `Só ${nameB}`,
      sub: `${lessonsB} aulas · 1 certificado`,
      price: pb,
      full: fb,
      href: bump.course.href ?? comboHref,
      cta: `Quero só o Redes por ${money(pb)}`,
      trackId: bump.course.id,
      trackLabel: bump.course.title,
      inc: [
        `${lessonsB} aulas em ${bump.page.modules.length} módulos`,
        "Bônus: cola do técnico e planilha da rede",
        "Certificado de 6 horas",
        "Comunidade de alunos",
        "Acesso vitalício, no computador ou celular",
      ],
    },
  ];

  const support = `${money(pc)} à vista ou parcelado · ${GUARANTEE_DAYS} dias de garantia`;

  return (
    <div className="cb2">
      {/* ---------- topo escuro ---------- */}
      <div className="cb2-top">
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
        <section className="cav-hero">
          <div className="cav-hero__in">
            <div className="cav-hero__text">
              <h1>
                <span className="cav-kicker">Combo · 2 cursos para a equipe de mídia</span>
                <span className="cav-hero__title">
                  A live do culto no OBS <span className="cb2-hl">e a rede que segura a live.</span>
                </span>
              </h1>
              <p className="cav-hero__sub">Dois cursos do zero ao avançado, sem precisar ser de TI.</p>
            </div>
            {COMBO_PAGE.video && (
              <div className="cav-video" style={{ "--video-ar": `${COMBO_PAGE.video.width} / ${COMBO_PAGE.video.height}` } as React.CSSProperties}>
                <SalesVideo src={COMBO_PAGE.video.src} poster={COMBO_PAGE.video.poster} vertical title={`Apresentação do ${comboName}`} />
                {XMAS && full > pc && <XmasSeal off={`${Math.round((1 - pc / full) * 100)}% OFF`} />}
              </div>
            )}
            <div className="cav-hero__buy">
              <a className="cav-cta" {...buyCombo("topo")}>
                Quero os dois por {money(pc)}
              </a>
              <a className="cb2-ghost" href="#cursos">
                Ver o que vem no combo
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14m-6-6 6 6 6-6" />
                </svg>
              </a>
              <p className="cb2-support cb2-support--dark">
                {full > pc && <s>de {money(full)}</s>} · à vista ou parcelado · {GUARANTEE_DAYS} dias de garantia
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- números ---------- */}
      <div className="cb2-stats">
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
            <dt>certificados</dt>
            <dd>2</dd>
          </div>
        </dl>
      </div>

      {/* ---------- por que os dois ---------- */}
      <section className="cb2-dark" aria-labelledby="cb2-porque" data-track-view="por que os dois">
        <div className="cb2-in">
          <p className="cav-kicker">Por que os dois</p>
          <h2 id="cb2-porque" className="cb2-h2">
            Cada elo da live <span className="cb2-hl">está em um dos cursos.</span>
          </h2>
          <div className="cb2-legend">
            <span>
              <i className="is-obs" aria-hidden="true" />
              {nameA}
            </span>
            <span>
              <i className="is-net" aria-hidden="true" />
              {nameB}
            </span>
          </div>
          <div className="cav-path cb2-path" aria-hidden="true">
            <span className="cav-path__line">
              <i />
            </span>
            {PATH.map((p) => (
              <div key={p.label} className={`is-${p.tone}`}>
                <span className="cav-path__ico">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {p.d}
                  </svg>
                </span>
                <span className="cav-path__label">{p.label}</span>
              </div>
            ))}
          </div>
          <p className="cb2-dark__note">Se um elo falha, a live cai. Com os dois cursos, você cuida do caminho inteiro.</p>
        </div>
      </section>

      {/* ---------- o que vem no combo ---------- */}
      <section id="cursos" className="cb2-sec" aria-labelledby="cb2-cursos" data-track-view="cursos">
        <div className="cb2-in">
          <p className="cb2-kicker">O que vem no combo</p>
          <h2 id="cb2-cursos" className="cb2-h2">
            Dois cursos, <span className="cb2-hl">do OBS à rede.</span>
          </h2>
          <ComboTabs tabs={tabs} />
        </div>
      </section>

      {/* ---------- por dentro das aulas ---------- */}
      {frames.length > 0 && (
        <section className="cb2-dark" aria-labelledby="cb2-aulas" data-track-view="aulas">
          <div className="cb2-in">
            <p className="cav-kicker">Por dentro das aulas</p>
            <h2 id="cb2-aulas" className="cb2-h2">
              Gravado na cabine da igreja, <span className="cb2-hl">com o equipamento de verdade.</span>
            </h2>
            <CavMonitor frames={frames} variant="pgm" />
          </div>
        </section>
      )}

      {/* ---------- bônus ---------- */}
      <section className="cb2-sec cb2-sec--full" aria-labelledby="cb2-bonus" data-track-view="bonus">
        <div className="cb2-in">
          <p className="cb2-kicker">Bônus inclusos</p>
          <h2 id="cb2-bonus" className="cb2-h2">
            Três bônus <span className="cb2-hl">que vêm junto.</span>
          </h2>
        </div>
        <div className="cb2-rail">
          {extra && (
            <article className="cb2-bonus">
              <div className="cb2-bonus__eq" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
              <span className="cb2-bonus__tag">Bônus · {moduleLessons(extra)} aulas</span>
              <h3>{main.page.v2?.bonusTitle ?? extra.title}</h3>
              <p>Da mesa de som ao OBS, com mixagem básica.</p>
            </article>
          )}
          {bonusImgs.map((b, i) => (
            <article key={b.title} className="cb2-bonus">
              <Image src={b.image!.src} alt={b.image!.alt} width={b.image!.width} height={b.image!.height} sizes="(max-width: 560px) 75vw, 300px" loading="lazy" />
              <span className="cb2-bonus__tag">{i === 0 ? "Bônus · PDF" : "Bônus · Planilha"}</span>
              <h3>{bump.page.v2?.bonusCards?.[i]?.title ?? b.title}</h3>
              <p>{i === 0 ? "O comando certo para cada problema de rede." : "Cada equipamento com o seu IP, sem endereço duplicado."}</p>
            </article>
          ))}
        </div>
        <div className="cb2-narrow">
          <a className="cav-cta" {...buyCombo("bônus")}>
            Quero os dois por {money(pc)}
          </a>
          <p className="cb2-support">{support}</p>
        </div>
      </section>

      {/* ---------- professor ---------- */}
      {teacher && (
        <section className="cb2-sec cb2-sec--tight" aria-labelledby="cb2-prof" data-track-view="professor">
          <div className="cb2-teacher">
            <Image src={teacher.photoScene ?? teacher.photo} alt={`${teacher.name}, professor dos dois cursos, operando uma mesa de som`} width={224} height={280} sizes="112px" loading="lazy" />
            <div className="cb2-teacher__who">
              <p className="cb2-kicker">Quem ensina</p>
              <h2 id="cb2-prof">{teacher.name}</h2>
              <p>Professor dos dois cursos.</p>
            </div>
            {teacher.stats && (
              <div className="cb2-teacher__stats">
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
      {proofs.length > 0 && (
        <section className="cb2-sec cb2-sec--full cb2-sec--top0" aria-labelledby="cb2-aval" data-track-view="depoimentos">
          <div className="cb2-in">
            <p className="cb2-kicker">Avaliações de alunos</p>
            <h2 id="cb2-aval" className="cb2-h2">
              {ratingTxt ? (
                <>
                  Nota {ratingTxt} <span className="cb2-hl">de quem já fez os cursos.</span>
                </>
              ) : (
                "O que dizem os alunos."
              )}
            </h2>
          </div>
          <div className="cb2-rail">
            {proofs.map((p) => (
              <figure key={p.name} className="cb2-review">
                {p.rating ? (
                  <span className="cav-stars" role="img" aria-label={`Nota ${p.rating} de 5`}>
                    {Array.from({ length: p.rating }, (_, i) => (
                      <Star key={i} />
                    ))}
                  </span>
                ) : null}
                <p className="cb2-review__title">{p.short}</p>
                <blockquote>{p.text}</blockquote>
                <figcaption>
                  {p.name} · aluno do {p.course}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ---------- faça a conta ---------- */}
      {sum > pc && (
        <section className="cb2-sec cb2-sec--top0" aria-labelledby="cb2-conta" data-track-view="conta">
          <div className="cb2-narrow">
            <p className="cb2-kicker">Faça a conta</p>
            <h2 id="cb2-conta" className="cb2-h2">
              Juntos saem <span className="cb2-hl">mais baratos.</span>
            </h2>
            <div className="cb2-receipt">
              <p>
                <span>{nameA}</span>
                <span>{money(pa)}</span>
              </p>
              <p>
                <span>{nameB}</span>
                <span>{money(pb)}</span>
              </p>
              <p className="cb2-receipt__sum">
                <span>Separados</span>
                <s>{money(sum)}</s>
              </p>
              <p className="cb2-receipt__total">
                <span>No combo</span>
                <strong>{money(pc)}</strong>
              </p>
              <p className="cb2-receipt__save">Você economiza {money(sum - pc)}</p>
            </div>
          </div>
        </section>
      )}

      {/* ---------- oferta ---------- */}
      <section id="oferta" className="cb2-dark cb2-offer" aria-labelledby="cb2-oferta" data-track-view="oferta">
        <div className="cb2-narrow cb2-narrow--flush">
          {XMAS && (
            <span className="cb2-xmas">
              <XmasManger />
              Oferta de Natal
            </span>
          )}
          <h2 id="cb2-oferta">Escolha a sua oferta</h2>
          <ComboPlans plans={plans} />
          <p className="cb2-support cb2-support--dark">à vista ou parcelado no cartão · compra segura pela Hotmart</p>
          <div className="cav-guarantee">
            <span aria-hidden="true">{GUARANTEE_DAYS}</span>
            <p>
              <strong>{GUARANTEE_DAYS} dias de garantia.</strong> Não gostou, recebe 100% de volta.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- perguntas ---------- */}
      <section className="cb2-sec" aria-labelledby="cb2-faq" data-track-view="duvidas">
        <div className="cb2-in">
          <p className="cb2-kicker">Dúvidas</p>
          <h2 id="cb2-faq" className="cb2-h2">
            Perguntas <span className="cb2-hl">frequentes</span>
          </h2>
          <div className="cb2-faq">
            {FAQ.map((f) => (
              <details key={f.q} className="cb2-acc">
                <summary>
                  <h3>{f.q}</h3>
                  <Chev />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- fechamento ---------- */}
      <section className="cb2-dark cb2-close" aria-label="Chamada final" data-track-view="final">
        <div className="cb2-narrow cb2-narrow--flush">
          <Image src={LOGO_H_SRC} alt="" width={LOGO_H_SIZE.width} height={LOGO_H_SIZE.height} className="cb2-close__logo" loading="lazy" />
          <p className="cb2-close__title">
            A live no ar e a rede estável, <span className="cb2-hl">no próximo culto.</span>
          </p>
          <a className="cav-cta" {...buyCombo("final")}>
            Quero os dois por {money(pc)}
          </a>
          <p className="cb2-support cb2-support--dark">{support}</p>
        </div>
      </section>

      {/* ---------- barra fixa ---------- */}
      <div className="cav-sticky">
        {XMAS && <XmasSeal className="xmas-seal--mini" />}
        <p>
          {full > pc && <s>de {money(full)}</s>}
          <strong>{money(pc)}</strong>
        </p>
        <a className="cav-cta" {...buyCombo("barra fixa")}>
          Quero os dois
        </a>
      </div>

      {/* ---------- aviso ao sair ---------- */}
      {full > pc && (
        <ExitPopup
          id="combo-v2"
          productName={comboName}
          itemId={COMBO_PAGE.slug}
          value={pc}
          badge="Antes de sair"
          title="Os dois cursos numa compra só."
          text="A live do culto no OBS e a rede que segura a live, com 2 certificados e acesso vitalício."
          priceFrom={formatPrice(full)}
          price={formatPrice(pc)}
          ctaHref={comboHref}
          ctaLabel={`Quero os dois por ${money(pc)}`}
          external
        />
      )}

      <SalesTracking itemId={COMBO_PAGE.slug} name={comboName} value={pc} />
      {main.page.utmifyPixelId && <UtmifyPixel pixelId={main.page.utmifyPixelId} />}
    </div>
  );
}
