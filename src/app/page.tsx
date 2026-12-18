import Link from "next/link";
import { Apple, BookOpen, Compass, Sparkles } from "lucide-react";
import { classes } from "@/lib/catalog";
import { Header, Footer, Mascot } from "@/components/Site";

const steps = [
  {
    icon: Compass,
    title: "01 · SCEGLI LA CLASSE",
    text: "Apri la sezione della tua classe e scopri il suo mondo.",
  },
  {
    icon: BookOpen,
    title: "02 · ENTRA IN UNA MATERIA",
    text: "Ogni materia ha uno spazio dedicato a fotografie, documenti e attività.",
  },
  {
    icon: Sparkles,
    title: "03 · PARTECIPA E CONDIVIDI",
    text: "Accedi al tuo spazio personale per caricare i tuoi lavori e ritrovarli quando vuoi.",
  },
];

export default function Home() {
  return (
    <div className="bitty-home">
      <Header home />
      <main>
        <section className="hero">
          <div>
            <span className="eyebrow">
              ✦ UN MONDO DI IDEE, IN UN&apos;UNICA RETE ✦
            </span>
            <h1>
              Impara.
              <br />
              <em>Esplora.</em> Condividi.
            </h1>
            <p>
              Ogni filo porta a una nuova scoperta. Entra nella tua classe,
              trova le materie, esplora i progetti e condividi i tuoi lavori con
              la comunità scolastica.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#rete">
                ESPLORA LA RAGNATELA ↓
              </a>
              <Link className="btn secondary" href="/register">
                CREA IL TUO SPAZIO
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="halo" />
            <Mascot size={235} preload />
          </div>
        </section>
        <div className="section-head" id="rete">
          <div>
            <h2>La rete della conoscenza</h2>
            <p>Sette porte. Infinite cose da scoprire.</p>
          </div>
        </div>
        <section className="web-stage">
          <div className="web-title">
            <span>SEGUI I FILI DELLA CURIOSITÀ</span>
            <strong>DA DOVE VUOI COMINCIARE?</strong>
          </div>
          <div className="portal-grid">
            {classes.map((item) => (
              <Link
                key={item.number}
                className={`portal-card ${item.theme}`}
                href={`/classi/${item.number}`}
              >
                <span className="num">0{item.number}</span>
                <strong>CLASSE {item.number}</strong>
                <small>{item.intro} · Entra →</small>
              </Link>
            ))}
            <Link className="portal-card teal" href="/scuola">
              <span className="num">✧</span>
              <strong>LA SCUOLA</strong>
              <small>Notizie, attività e progetti · Scopri →</small>
            </Link>
            <Link className="portal-card wide" href="/maestre">
              <strong>
                <Apple /> SPAZIO MAESTRE
              </strong>
              <small>
                Area dedicata alle insegnanti · Accedi agli strumenti di lavoro
                →
              </small>
            </Link>
          </div>
          <div className="web-mascot">
            <Mascot size={72} />
            <span>
              <b>Il consiglio di Bitty</b>
              <br />
              Non esistono strade sbagliate quando si è curiosi!
            </span>
          </div>
        </section>
        <div className="section-head">
          <div>
            <h2>Come funziona BITTY</h2>
            <p>Un piccolo viaggio, in tre semplici passi.</p>
          </div>
        </div>
        <div className="feature-grid">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="feature">
              <Icon />
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer home />
    </div>
  );
}
