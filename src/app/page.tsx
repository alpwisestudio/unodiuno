import Image from "next/image";
import { Clock } from "@/components/Clock";
import { Motion } from "@/components/Motion";
import { Services } from "@/components/Services";
import { Split } from "@/components/Split";
import { contact, images, materials, projects, stats, steps } from "@/lib/content";

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

function Photo({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <div className="reveal-inner">
      <Image src={src} alt={alt} fill sizes={sizes} />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Motion />

      {/* ───── HERO ───── */}
      <header className="hero">
        <div className="hero-media" id="heroMedia">
          <Image src={images.hero.src} alt={images.hero.alt} fill preload sizes="100vw" quality={85} />
        </div>
        <nav className="nav fade" data-delay="900" aria-label="Principale">
          <a className="logo" href="#">Unodiuno</a>
          <ul>
            <li><a href="#firma">La firma</a></li>
            <li><a href="#servizi">Servizi</a></li>
            <li><a href="#progetti">Progetti</a></li>
            <li><a href="#metodo">Metodo</a></li>
          </ul>
          <div className="right">
            <Clock />
            <a className="cta" href="#contatti">Prenota un incontro</a>
          </div>
        </nav>
        <div className="hero-inner" id="heroInner">
          <div className="hero-body">
            <div>
              <div className="label fade" data-delay="1000">Atelier di interior architecture · Gallarate</div>
              <Split as="h1" data-delay="1050">Ogni spazio racconta una storia. Noi la progettiamo da zero.</Split>
              <div className="fade" data-delay="1300">
                <a className="btn light magnetic" href="#contatti">Iniziamo un progetto <Arrow /></a>
              </div>
            </div>
            <div className="scroll-ind fade" data-delay="1500"><i />Scorri per scoprire</div>
          </div>
          <Split className="wordmark" id="wm" mode="chars" data-delay="650" aria-label="Unodiuno">
            <span className="wm-in">Unodiuno</span>
          </Split>
        </div>
      </header>

      <main>
        {/* ───── INTRO ───── */}
        <section id="firma">
          <div className="wrap">
            <Split as="p" className="statement">
              L&apos;arredo non si sceglie. Si progetta.{" "}
              <span className="soft">Residenziale, hospitality e business, con un&apos;unica filosofia progettuale.</span>
            </Split>
            <div className="bento">
              <div className="card tone fade">
                <svg className="mark" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="6" y="6" width="12" height="28" rx="1" />
                  <rect x="22" y="6" width="12" height="28" rx="6" />
                </svg>
                <div>
                  <div className="label" style={{ marginBottom: 10 }}>Pensato per chi cerca</div>
                  <p>qualcosa che non esiste ancora. Nessun catalogo: ogni pezzo nasce per il suo spazio.</p>
                </div>
              </div>
              <div className="card photo reveal-img" data-reveal="" data-cursor="Atelier">
                <Photo {...images.atelier} sizes="(max-width: 960px) 100vw, 40vw" />
                <span className="cap">Realizzato in Italia, da artigiani</span>
              </div>
              <div className="card stat fade">
                <div className="label">(Esperienza)</div>
                <div className="big"><span data-count="15">15</span>+</div>
                <div className="row"><span>anni di interior architecture<br />e arredo bespoke</span><span>Gallarate</span></div>
              </div>
            </div>
            <div className="under fade">
              <span className="label">(La firma — 01)</span>
              <span>Un unico interlocutore, dall&apos;idea alla consegna.</span>
              <a href="#metodo">Scopri il metodo</a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track" id="mq">
            {[...materials, ...materials].map((m, i) => <span key={i}>{m}</span>)}
          </div>
        </div>

        {/* ───── SERVIZI ───── */}
        <section className="services" id="servizi">
          <div className="wrap">
            <Split as="h2" className="sec-title" mode="chars">I nostri <em>servizi</em></Split>
            <div className="srv-lead fade">
              <span className="label">(Servizi — 02)</span>
              <p>Lo spazio è il primo materiale del progetto. <span className="soft">Il resto lo disegniamo intorno a te.</span></p>
            </div>
            <Services />
          </div>
        </section>

        {/* ───── PROGETTI ───── */}
        <section id="progetti">
          <div className="wrap">
            <div className="sec-head">
              <Split as="h2" className="sec-title" mode="chars">Progetti</Split>
              <span className="label fade">(Progetti — 03)</span>
            </div>
            <div className="work-grid">
              {projects.map((p, i) => (
                <a key={p.title} className={`proj${i === 2 ? " s4" : ""}`} href="#" data-cursor="Vedi">
                  <div className="ph reveal-img" data-reveal="">
                    <Photo {...p.image} sizes={i === 2 ? "(max-width: 960px) 100vw, 33vw" : "(max-width: 960px) 100vw, 50vw"} />
                  </div>
                  <div className="meta fade">
                    <div><h3>{p.title}</h3><div className="sub">{p.sub}</div></div>
                    {p.chips.length > 0 && <div className="chips">{p.chips.map((c) => <span key={c}>{c}</span>)}</div>}
                  </div>
                </a>
              ))}
              <div className="work-note">
                <Split as="p">
                  <b>Ogni progetto porta un nome.</b> Prima ancora, porta una visione: la tua. Noi la traduciamo in proporzioni, luce e materia.
                </Split>
                <div className="fade"><a className="btn magnetic" href="#">Tutti i progetti <Arrow /></a></div>
              </div>
            </div>
            <div className="nums">
              {stats.map((s) => (
                <div key={s.label} className="fade">
                  <div className="v"><span data-count={s.value}>{s.value}</span>{s.suffix}</div>
                  <div className="k">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── LA FIRMA ───── */}
        <section className="tight">
          <div className="wrap">
            <div className="firma-intro">
              <Split as="h2" className="sec-title">La mano dietro <em>ogni</em> spazio</Split>
              <div className="fade">
                <span className="label">(La firma — 04)</span>
                <p>Il fondatore segue personalmente ogni progetto, dal primo sopralluogo all&apos;ultima installazione.</p>
              </div>
            </div>
            <div className="firma-grid">
              <div className="card photo reveal-img" data-reveal="" data-cursor="Atelier">
                <Photo {...images.tools} sizes="(max-width: 960px) 100vw, 33vw" />
                <span className="cap">L&apos;atelier · Via Pegoraro 6</span>
              </div>
              <div className="card tone fade">
                <span className="label">Una filosofia</span>
                <p className="philo">L&apos;eleganza non segue le mode. <em>Le supera.</em></p>
              </div>
              <figure className="card quote-card fade">
                <blockquote>“Il vero lusso non è stupire oggi. È emozionare anche tra vent&apos;anni.”</blockquote>
                <figcaption className="who">
                  <span className="av" aria-hidden="true">DC</span>
                  <div><b>Davide Cotislo</b><br /><span className="muted">Fondatore, Unodiuno Studio</span></div>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ───── METODO ───── */}
        <section id="metodo" className="tight">
          <div className="wrap">
            <div className="sec-head">
              <Split as="h2" className="sec-title" mode="chars">Il <em>metodo</em></Split>
              <span className="label fade">(Metodo — 05)</span>
            </div>
            <ol className="method" data-reveal="">
              {steps.map((s, i) => (
                <li key={s.title} className="step">
                  <span className="i">0{i + 1}</span>
                  <div><h3>{s.title}</h3><p>{s.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      {/* ───── FOOTER ───── */}
      <footer id="contatti">
        <div className="wrap">
          <span className="label">Hai uno spazio da immaginare?</span>
          <div className="mail">
            <Split as="a" className="big" mode="chars" href={`mailto:${contact.email}`}>{contact.email}</Split>
            <a className="btn magnetic" href={`mailto:${contact.email}?subject=Appuntamento`}>Prenota un appuntamento <Arrow /></a>
          </div>
          <div className="foot-grid">
            <div><h2>L&apos;atelier</h2><p>{contact.address}.<br />Riceviamo esclusivamente su appuntamento.</p></div>
            <div><h2>Naviga</h2><ul><li><a href="#firma">La firma</a></li><li><a href="#servizi">Servizi</a></li><li><a href="#progetti">Progetti</a></li><li><a href="#metodo">Metodo</a></li></ul></div>
            <div><h2>Contatti</h2><ul>
              {contact.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
              {contact.hours.map((h) => <li key={h}>{h}</li>)}
            </ul></div>
            <div><h2>Social</h2><ul>{contact.social.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul></div>
          </div>
          <Split className="foot-wm" mode="chars" aria-hidden="true"><span className="wm-in">Unodiuno</span></Split>
          <div className="foot-meta">
            <span>© 2026 Unodiuno Studio · P.IVA {contact.vat}</span>
            <span>Progettato a Gallarate. Realizzato in Italia.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
