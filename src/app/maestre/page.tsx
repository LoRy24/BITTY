import Link from "next/link";
import {
  Apple,
  Archive,
  BookOpen,
  Camera,
  MessageCircle,
  Upload,
} from "lucide-react";
import { BackHome, Banner, Bar, SchoolPage } from "@/components/Site";

export const metadata = { title: "Maestre" };
const tools = [
  {
    icon: BookOpen,
    title: "Materiali didattici",
    text: "Raccolta di schede e documenti.",
  },
  {
    icon: Archive,
    title: "Archivio per classe",
    text: "Materiali organizzati per classe e materia.",
  },
  {
    icon: Camera,
    title: "Gestione fotografie",
    text: "Album e raccolte fotografiche.",
  },
  {
    icon: MessageCircle,
    title: "Comunicazioni interne",
    text: "Avvisi e condivisioni tra insegnanti.",
  },
];
export default function TeachersInfo() {
  return (
    <SchoolPage crumbs={[{ label: "Maestre" }]}>
      <Banner
        eyebrow="SPAZIO DI LAVORO"
        title="Maestre"
        text="Uno spazio pensato per organizzare e condividere il lavoro didattico."
        icon={Apple}
        color="#F8DDEB"
        size={130}
      />
      <Bar color="#A34D75">Strumenti e aree di lavoro</Bar>
      <div className="teacher-tools">
        {tools.map(({ icon: Icon, title, text }) => (
          <div key={title} className="panel">
            <Icon /> <b>{title}</b>
            <br />
            <small>{text}</small>
          </div>
        ))}
      </div>
      <div className="teacher-access">
        <div className="panel center">
          <h2>
            <Link href="/area-maestre">
              <Upload /> Accedi all&apos;area maestre
            </Link>
          </h2>
          <p>
            Carica fotografie e documenti nelle classi e materie corrispondenti.
          </p>
        </div>
        <div className="panel center">
          <b>Prima configurazione</b>
          <br />
          Se questo è il primo avvio di BITTY, crea l&apos;account responsabile
          delle insegnanti.
          <br />
          <Link href="/setup-maestra">
            <b>Crea il primo account maestra</b>
          </Link>
          <br />
          <br />
          Se hai già un account,{" "}
          <Link href="/login">
            <b>accedi all&apos;area maestre</b>
          </Link>
          .
        </div>
      </div>
      <BackHome />
    </SchoolPage>
  );
}
