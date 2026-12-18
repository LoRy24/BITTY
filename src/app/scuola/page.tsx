import { Camera, Folder, Megaphone, PartyPopper, School } from "lucide-react";
import { BackHome, Banner, Bar, SchoolPage } from "@/components/Site";

export const metadata = { title: "Scuola" };
const areas = [
  {
    id: "avvisi",
    label: "Avvisi",
    heading: "Comunicazioni e avvisi",
    icon: Megaphone,
    color: "#F8E8CF",
    text: "Avvisi importanti e comunicazioni rivolte alle famiglie.",
  },
  {
    id: "eventi",
    label: "Eventi",
    heading: "Eventi e iniziative",
    icon: PartyPopper,
    color: "#F8DDE5",
    text: "Progetti, feste, uscite e iniziative scolastiche.",
  },
  {
    id: "galleria",
    label: "Galleria",
    heading: "Galleria della scuola",
    icon: Camera,
    color: "#E9E0FA",
    text: "Fotografie delle manifestazioni e delle attività comuni.",
  },
  {
    id: "documenti",
    label: "Documenti",
    heading: "Documenti condivisi",
    icon: Folder,
    color: "#DCE9FA",
    text: "Circolari, materiali informativi e documenti utili.",
  },
];
export default function SchoolInfo() {
  return (
    <SchoolPage crumbs={[{ label: "Scuola" }]}>
      <Banner
        eyebrow="LA NOSTRA COMUNITÀ"
        title="SCUOLA"
        text="Un unico spazio per condividere la vita della scuola."
        icon={School}
        color="#DDF0E4"
        ink="#28664F"
        size={130}
      />
      <nav className="tile-grid">
        {areas.map(({ id, icon: Icon, label, color }) => (
          <a key={id} href={"#" + id} style={{ backgroundColor: color }}>
            <Icon />
            <br />
            {label.toUpperCase()}
          </a>
        ))}
      </nav>
      {areas.map(({ id, icon: Icon, heading, text }) => (
        <section key={id}>
          <Bar id={id} color="#36866F">
            <Icon /> {heading}
          </Bar>
          <div className="panel">
            {text}
            <br />
            <small className="muted">
              Nessun contenuto pubblicato al momento.
            </small>
          </div>
        </section>
      ))}
      <BackHome />
    </SchoolPage>
  );
}
