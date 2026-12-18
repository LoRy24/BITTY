import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  School,
  Sparkles,
  UserRoundPlus,
} from "lucide-react";
import { classes } from "@/lib/catalog";
import { Footer, Mascot } from "@/components/Site";
import { BittyWeb } from "@/components/BittyWeb";

const steps = [
  {
    icon: Compass,
    title: "Scegli la classe",
    text: "Apri la sezione della tua classe e scopri il suo mondo.",
  },
  {
    icon: BookOpen,
    title: "Entra in una materia",
    text: "Ogni materia ha uno spazio dedicato a fotografie, documenti e attività.",
  },
  {
    icon: Sparkles,
    title: "Partecipa e condividi",
    text: "Accedi al tuo spazio personale per caricare i tuoi lavori e ritrovarli quando vuoi.",
  },
];

function Rays() {
  return (
    <svg
      viewBox="0 0 38 44"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="5"
      aria-hidden="true"
    >
      <path d="M29 12L19 3M22 23L4 20M26 34L14 40" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">
                <Sparkles size={20} /> La rete della conoscenza
              </span>
              <h1>
                Impara. Esplora.
                <br />
                <em>
                  Condividi.
                  <svg
                    viewBox="0 0 310 23"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 16Q134 -6 302 11Q312 14 303 18Q145 8 7 22Q-3 23 4 16"
                      fill="currentColor"
                    />
                  </svg>
                </em>
              </h1>
              <p>
                Ogni filo porta a una nuova scoperta. Entra nella tua classe,
                esplora le materie e condividi i tuoi lavori con la comunità
                scolastica.
              </p>
              <div className="hero-actions">
                <a className="btn" href="#rete">
                  Esplora la rete <ArrowDown size={20} />
                </a>
                <Link className="btn secondary" href="/register">
                  <UserRoundPlus size={19} /> Crea il tuo spazio
                </Link>
              </div>
            </div>
            <BittyWeb />
          </div>
          <svg
            className="wave"
            viewBox="0 0 1440 74"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 36Q200 87 470 43T970 39T1440 16V75H0Z"
              fill="currentColor"
            />
          </svg>
        </section>
        <section className="wrap portals" id="rete">
          <h2 className="section-title">
            <Rays />
            Scegli la tua classe
            <Rays />
          </h2>
          <div className="portal-grid">
            {classes.map(({ number, theme, intro }) => (
              <Link
                key={number}
                href={`/classi/${number}`}
                className={`portal-card ${theme}`}
              >
                <span className="number" aria-hidden="true">
                  {number}
                </span>
                <strong>Classe {number}</strong>
                <small>{intro}</small>
                <span className="go">
                  <ArrowRight size={20} />
                </span>
              </Link>
            ))}
          </div>
          <div className="more-links">
            <Link href="/scuola">
              <School />
              <div>
                <strong>La scuola</strong>
                <small>Notizie, attività e progetti</small>
              </div>
              <ArrowRight />
            </Link>
            <Link href="/maestre">
              <GraduationCap />
              <div>
                <strong>Spazio maestre</strong>
                <small>Accedi agli strumenti di lavoro</small>
              </div>
              <ArrowRight />
            </Link>
          </div>
        </section>
        <section className="wrap steps">
          <h2 className="section-title">Come funziona BITTY</h2>
          <div className="feature-grid">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <aside className="tip">
            <Mascot size={82} />
            <div>
              <b>Il consiglio di Bitty</b>
              <p>Non esistono strade sbagliate quando si è curiosi!</p>
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}
