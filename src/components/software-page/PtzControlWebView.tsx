import Image from "next/image";
import Link from "next/link";
import { SOFTWARE } from "@/config/software";
import type { DownloadLeadInput, DownloadLeadResult, RegisterDownload } from "@/lib/leads";
import DownloadModal from "./DownloadModal";
import "@/components/sections/software/software.css";
import "./software-page.css";

const PTZ = SOFTWARE.find((s) => s.id === "ptz-control-web")!;

/** endereço do painel (para colar no OBS ou abrir no navegador) */
export const PTZ_PANEL_URL = "http://127.0.0.1:8765/obs";
/** vídeo tutorial (enviado pelo Jonas em 21/11/2026); vazio = botão "em breve" no popup */
export const PTZ_TUTORIAL_URL = "https://www.youtube.com/watch?v=ISkOzuhff04";
export const PTZ_VERSION = "1.4.0";
const IMG = "/images/softwares/ptz-control-web";
const YOUTUBE = "https://www.youtube.com/@CultoemOff";

/** Recursos da versão 1.4.0 (documento do Jonas de 05/12/2026), do mais novo ao mais básico. */
const FEATURES: { title: string; text: string; icon: string }[] = [
  { title: "Rastreio automático (beta)", text: "A câmera segue a pessoa pela imagem; um clique escolhe quem seguir.", icon: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" },
  { title: "Controle de videogame", text: "Controle comum por USB ou Bluetooth.", icon: "M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14 14h-4l-1.6 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4zM8 11v3M6.5 12.5h3" },
  { title: "Controle pelo celular", text: "Na mesma rede, lendo um QR Code.", icon: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2" },
  { title: "Pan, tilt, zoom, foco e Home", text: "Com velocidade de 1 a 20.", icon: "M12 4v16M4 12h16M12 4l-3 3M12 4l3 3M12 20l-3-3M12 20l3-3" },
  { title: "Presets com nome", text: "Clique para chamar, botão direito para salvar, teclas 1 a 0 como atalho.", icon: "M6 4h12v16l-6-4-6 4z" },
  { title: "Até 8 câmeras", text: "Com indicador de câmera respondendo.", icon: "M3 7h11v10H3zM14 10l7-3v10l-7-3" },
  { title: "Vários protocolos", text: "VISCA over IP, VISCA Serial, ONVIF e USB (UVC), como a OBSBOT Tiny 2.", icon: "M5 12h14M5 12l3-3M5 12l3 3M19 12l-3-3M19 12l-3 3" },
  { title: "Busca de câmeras na rede", text: "Encontra as câmeras ONVIF e preenche o cadastro.", icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4" },
  { title: "Integração com o OBS Studio", text: "Troca de câmera pela cena, indicação PGM/PVW e teclas de atalho.", icon: "M4 5h16v11H4zM9 20h6M12 16v4" },
  { title: "Stream Deck, Ulanzi e Companion", text: "Plugins para Elgato Stream Deck e Ulanzi Deck (D200); Bitfocus Companion por HTTP.", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { title: "Backup e restauração", text: "Das câmeras, dos presets e das configurações.", icon: "M12 4v10m0 0-4-4m4 4 4-4M5 20h14" },
  { title: "Atualização pelo próprio programa", text: "Sobre → Procurar atualizações.", icon: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" },
  { title: "Do seu jeito", text: "Português, inglês, espanhol e alemão · tema claro ou escuro · layout horizontal ou vertical.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" },
];

/** o que cada botão do controle de videogame faz */
const GAMEPAD: [string, string][] = [
  ["Analógico esquerdo", "Move a câmera, inclusive nas diagonais"],
  ["Analógico direito (cima e baixo)", "Aumenta e diminui a velocidade (1 a 20)"],
  ["RT / LT (gatilhos)", "Zoom + / Zoom −"],
  ["RB / LB", "Foco longe / Foco perto"],
  ["X", "Foco automático"],
  ["Direcional (setas)", "Escolhe um preset"],
  ["A / Y", "Chama / salva o preset escolhido"],
  ["B", "Passa para a próxima câmera"],
  ["L3 (clique do analógico esquerdo)", "Liga e desliga o rastreio automático"],
];

const REQUIREMENTS: [string, string][] = [
  ["Sistema", "Windows 10 ou 11 (64 bits) ou macOS 13.5 ou mais novo (Apple Silicon e Intel)"],
  ["OBS Studio", "Versão 33 ou mais nova (o painel também abre direto no navegador)"],
  ["Troca de câmera pela cena e rastreio", "Servidor WebSocket do OBS ligado"],
  ["Controle pelo celular", "Celular na mesma rede do computador (Wi-Fi ou cabo)"],
  ["Câmeras", "VISCA over IP (UDP/TCP), VISCA Serial, ONVIF ou USB (UVC)"],
  ["Internet", "Só para baixar e atualizar; o controle das câmeras é local"],
];

const CHANGELOG: [string, string][] = [
  ["1.4.0", "Controle pelo celular na mesma rede: QR Code, joystick, presets e troca de câmera."],
  ["1.3.0", "Rastreio automático pela imagem, com clique para seguir. Configurações revisadas."],
  ["1.2.3", "Câmeras USB: preset e Home em passos curtos."],
  ["1.2.2", "Cada usuário do computador com as suas configurações."],
  ["1.2.1", "Presets a partir de 1 e versão no rodapé."],
  ["1.2.0", "Versão para macOS, publicada junto com a de Windows."],
];

type Props = {
  downloadUrl: string;
  /** instalador do macOS */
  downloadUrlMac: string;
  action: (input: DownloadLeadInput) => Promise<DownloadLeadResult>;
  /** registra o clique em "Baixar" no cadastro */
  registerDownload?: RegisterDownload;
};

/** Página do PTZ Control Web (versão 1.4.0): rastreio, controle de videogame e pelo celular, recursos, onde usar, requisitos e download com cadastro. */
export default function PtzControlWebView({ downloadUrl, downloadUrlMac, action, registerDownload }: Props) {
  // um botão por sistema: cada um abre o cadastro e, depois, o passo a passo daquele sistema
  const download = (location: string) => (
    <div className="dl-group">
      {(["windows", "mac"] as const).map((platform) => (
        <DownloadModal
          key={platform}
          platform={platform}
          source={PTZ.id}
          productName={PTZ.name}
          downloadUrl={platform === "mac" ? downloadUrlMac : downloadUrl}
          panelUrl={PTZ_PANEL_URL}
          tutorialUrl={PTZ_TUTORIAL_URL}
          action={action}
          registerDownload={registerDownload}
          location={location}
          sideImage={{ src: `${IMG}/gamepad-obsbot.webp`, alt: "Controle de videogame movendo uma OBSBOT Tiny 2", width: 810, height: 1080 }}
        />
      ))}
    </div>
  );

  return (
    <>
      <header className="swp-hero ptzp-hero">
        <div className="ptzp-hero__inner">
          <div className="swp-hero__text">
            <p className="swp-hero__channel">
              <span aria-hidden="true" />
              Software gratuito · versão {PTZ_VERSION}
            </p>
            <h1 className="swp-hero__title">{PTZ.name}</h1>
            <p className="swp-hero__tagline">A câmera segue o pregador sozinha. E você controla o resto com um controle de videogame.</p>
            <p className="swp-hero__desc">{PTZ.description}</p>
            <div className="swp-hero__actions">
              {download("topo")}
              <a className="swp-hero__link" href="#rastreio">
                Ver as novidades
              </a>
            </div>
            <p className="ptzp-hero__fine">Windows 10 e 11 · macOS 13.5+ · Gratuito</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--wide">
            <Image src={`${IMG}/horizontal-pt.webp`} alt="Painel do PTZ Control Web com 4 câmeras, controles de movimento e zoom e 15 presets com nome" width={1600} height={543} priority sizes="(max-width: 1240px) 100vw, 1200px" />
          </figure>
        </div>
      </header>

      {/* destaque 1: rastreio automático (novo na 1.3) */}
      <section id="rastreio" className="swp-section" aria-labelledby="rastreio-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">Rastreio automático · beta</p>
            <h2 id="rastreio-title" className="swp-title">
              A câmera acompanha quem está no palco.
            </h2>
            <p className="swp-lead">
              O PTZ Control Web olha a imagem da câmera no OBS, encontra a pessoa e move a câmera para mantê-la no quadro. Funciona com
              qualquer câmera PTZ cadastrada, mesmo as que não têm rastreio próprio.
            </p>
            <ul className="ptzp-list">
              <li>Clique na pessoa para escolher quem seguir</li>
              <li>Pessoa à esquerda, no centro ou à direita do quadro</li>
              <li>Ritmo calmo, normal ou rápido</li>
              <li>Segue pelo rosto em plano fechado</li>
              <li>Um toque na câmera ou num preset devolve o controle manual</li>
            </ul>
            <p className="ptzp-note">Recurso em beta. Precisa do OBS aberto com o servidor WebSocket ligado.</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--tall">
            <Image
              src={`${IMG}/tracking-panel-pt.webp`}
              alt="Quadro de rastreio do PTZ Control Web seguindo uma pessoa no palco, com a moldura verde e as opções de posição e ritmo"
              width={1248}
              height={1338}
              sizes="(max-width: 900px) 80vw, 420px"
            />
            <figcaption className="ptzp-caption">A imagem da câmera nesta tela é uma ilustração.</figcaption>
          </figure>
        </div>
      </section>

      {/* destaque 2: controle de videogame, com o mapa dos botões */}
      <section id="controle" className="swp-section swp-section--alt" aria-labelledby="gamepad-title">
        <div className="swp-section__inner ptzp-split ptzp-split--reverse">
          <div>
            <p className="swp-kicker">Controle de videogame</p>
            <h2 id="gamepad-title" className="swp-title">
              Opere a câmera com um controle de videogame.
            </h2>
            <p className="swp-lead">
              Conecte um controle comum, por USB ou Bluetooth, e faça tudo sem mouse: mover, dar zoom, focar, chamar e salvar presets,
              trocar de câmera e ligar o rastreio.
            </p>
            <table className="ptzp-table ptzp-table--map">
              <caption className="sr-only">O que cada botão do controle faz</caption>
              <tbody>
                {GAMEPAD.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figure className="ptzp-shot ptzp-shot--photo">
            <Image src={`${IMG}/gamepad-obsbot.webp`} alt="Controle de videogame movendo uma câmera OBSBOT Tiny 2" width={810} height={1080} sizes="(max-width: 900px) 80vw, 420px" />
          </figure>
        </div>
      </section>

      {/* novo na 1.4: controle pelo celular */}
      <section id="celular" className="swp-section" aria-labelledby="celular-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">Controle pelo celular</p>
            <h2 id="celular-title" className="swp-title">
              O celular vira controle remoto.
            </h2>
            <p className="swp-lead">
              Leia o QR Code nas configurações e controle as câmeras pelo celular ou tablet: joystick, zoom, presets e troca de câmera.
              Funciona na mesma rede do computador, com senha opcional.
            </p>
            <ul className="ptzp-list">
              <li>
                Ative em <b>Configurações → Geral → Acesso pelo celular</b>
              </li>
              <li>Escolha o que o celular mostra: controle e presets, só o controle ou só os presets</li>
              <li>“Gerar novo QR Code” tira o acesso de quem já tinha lido o anterior</li>
              <li>O celular não alcança as configurações nem os dados das câmeras</li>
            </ul>
            <figure className="ptzp-shot ptzp-shot--qr">
              <Image
                src={`${IMG}/celular-qr-pt.webp`}
                alt="Opção Acesso pelo celular nas configurações, com o QR Code, a escolha do que o celular mostra e a senha opcional"
                width={1444}
                height={560}
                sizes="(max-width: 900px) 92vw, 560px"
              />
            </figure>
            <p className="ptzp-note">Só na mesma rede (Wi-Fi ou cabo): não funciona pela internet.</p>
          </div>
          <figure className="ptzp-shot ptzp-shot--phone">
            <Image
              src={`${IMG}/celular-pt.webp`}
              alt="Tela do PTZ Control Web no celular, com as câmeras, o joystick, o zoom, o Home e a velocidade"
              width={725}
              height={1568}
              sizes="(max-width: 900px) 60vw, 300px"
            />
          </figure>
        </div>
      </section>

      <section id="recursos" className="swp-section swp-section--alt" aria-labelledby="recursos-title">
        <div className="swp-section__inner">
          <p className="swp-kicker">Recursos</p>
          <h2 id="recursos-title" className="swp-title">
            Tudo o que a operação de câmeras do culto precisa.
          </h2>
          <ul className="swp-features">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="swp-feature" data-reveal data-glow style={{ "--i": i % 3 } as React.CSSProperties}>
                <span className="swp-feature__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d={f.icon} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="swp-section" aria-labelledby="obs-title">
        <div className="swp-section__inner ptzp-split">
          <div>
            <p className="swp-kicker">Dentro do OBS</p>
            <h2 id="obs-title" className="swp-title">
              O painel fica ao lado da sua live.
            </h2>
            <p className="swp-lead">O painel abre no endereço abaixo e pode ser usado em três lugares:</p>
            <p className="ptzp-url">
              <code>{PTZ_PANEL_URL}</code>
            </p>
            <ul className="ptzp-list">
              <li>
                <b>OBS Studio</b>, como painel (Painéis › Painéis personalizáveis com URL…).
              </li>
              <li>
                <b>Direto no navegador</b>, abrindo o mesmo endereço.
              </li>
              <li>
                <b>Outros softwares</b> compatíveis com fonte de navegador.
              </li>
            </ul>
          </div>
          <figure className="ptzp-shot ptzp-shot--tall">
            <Image src={`${IMG}/vertical-pt.webp`} alt="Painel vertical do PTZ Control Web em tema claro, como fica numa doca estreita do OBS" width={700} height={1172} sizes="(max-width: 900px) 80vw, 420px" />
          </figure>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="cameras-title">
        <div className="swp-section__inner ptzp-split ptzp-split--reverse">
          <div>
            <p className="swp-kicker">Câmeras</p>
            <h2 id="cameras-title" className="swp-title">
              Rede, serial ou USB: cadastre e opere.
            </h2>
            <p className="swp-lead">
              Use câmeras de rede com VISCA ou ONVIF, câmeras com VISCA Serial ou câmeras USB, como a OBSBOT Tiny 2. A
              busca na rede encontra as câmeras ONVIF para você cadastrar com um clique.
            </p>
          </div>
          <figure className="ptzp-shot">
            <Image src={`${IMG}/cameras-pt.webp`} alt="Tela de cadastro de câmera com a busca na rede mostrando duas câmeras encontradas" width={1200} height={1275} sizes="(max-width: 900px) 92vw, 520px" />
          </figure>
        </div>
      </section>

      <section className="swp-section" aria-labelledby="req-title">
        <div className="swp-section__inner ptzp-req">
          <div>
            <p className="swp-kicker">Requisitos e instalação</p>
            <h2 id="req-title" className="swp-title">
              Instale em três passos.
            </h2>
            <ol className="swp-steps ptzp-steps">
              <li>
                <span>01</span>
                <h3>Baixe o instalador do seu sistema</h3>
                <p>Escolha Windows ou macOS, cadastre-se e baixe. O passo a passo de cada sistema aparece junto com o download.</p>
              </li>
              <li>
                <span>02</span>
                <h3>Instale</h3>
                <p>
                  No Windows, se aparecer o SmartScreen: Mais informações › Executar assim mesmo. No Mac, na primeira vez: Ajustes do
                  Sistema › Privacidade e Segurança › Abrir Mesmo Assim.
                </p>
              </li>
              <li>
                <span>03</span>
                <h3>Coloque no OBS</h3>
                <p>O programa inicia junto com o computador. No OBS, adicione o painel em Painéis › Painéis personalizáveis com URL….</p>
              </li>
            </ol>
            <p className="ptzp-note">
              Atualizações: <b>Configurações → Sobre → Procurar atualizações → Baixar e instalar</b>.
            </p>
            <p className="ptzp-note">
              Passo a passo completo, com imagens:{" "}
              <Link href="/blog/controlar-camera-ptz-obs-studio">como controlar câmeras PTZ no OBS Studio com o PTZ Control Web</Link>.
            </p>
          </div>
          <table className="ptzp-table">
            <caption className="sr-only">Requisitos do PTZ Control Web</caption>
            <tbody>
              {REQUIREMENTS.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="swp-section swp-section--alt" aria-labelledby="novidades-title">
        <div className="swp-section__inner">
          <p className="swp-kicker">Novidades</p>
          <h2 id="novidades-title" className="swp-title">
            O que mudou nas últimas versões.
          </h2>
          <dl className="ptzp-changelog">
            {CHANGELOG.map(([v, t]) => (
              <div key={v}>
                <dt>v{v}</dt>
                <dd>{t}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="download" className="swp-section swp-download" aria-labelledby="download-title">
        <div className="swp-section__inner ptzp-final">
          <p className="swp-kicker">Download gratuito</p>
          <h2 id="download-title" className="swp-title">
            Baixe o {PTZ.name}.
          </h2>
          <p className="swp-lead">Gratuito, para Windows e macOS. Você se cadastra em 10 segundos e o download é liberado na hora.</p>
          <div className="ptzp-final__cta">{download("rodapé")}</div>
          <p className="ptzp-credits">
            Desenvolvido por{" "}
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
              Culto em Off
            </a>
            . Projeto criado por Jonas Silva e Daniel Frizzatti. Jonas é o criador do Culto em Off, projeto voltado a
            compartilhar conhecimento, ferramentas e soluções para áudio, vídeo, transmissão e tecnologia em igrejas. Daniel é
            designer e desenvolvedor, contribuindo com o desenvolvimento e a experiência do PTZ Control Web.
          </p>
        </div>
      </section>
    </>
  );
}
