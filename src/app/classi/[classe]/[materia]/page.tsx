import Link from "next/link";
import { notFound } from "next/navigation";
import { SchoolPage, Banner, Bar } from "@/components/Site";
import { classes, getSubject, sections, subjects } from "@/lib/catalog";

type Props = PageProps<"/classi/[classe]/[materia]">;
export const dynamicParams = false;
export const generateStaticParams = () =>
  classes.flatMap((c) =>
    subjects.map((s) => ({ classe: String(c.number), materia: s.slug })),
  );
export async function generateMetadata({ params }: Props) {
  const { classe, materia } = await params;
  return { title: `Classe ${classe} - ${getSubject(materia)?.name ?? ""}` };
}
export default async function SubjectPage({ params }: Props) {
  const { classe, materia } = await params;
  const subject = getSubject(materia);
  if (!subject) notFound();
  const classHref = `/classi/${classe}`;
  return (
    <SchoolPage
      crumbs={[
        { label: "Classe " + classe, href: classHref },
        { label: subject.name.toUpperCase() },
      ]}
    >
      <Banner
        eyebrow={`CLASSE ${classe} · MATERIA`}
        title={subject.name.toUpperCase()}
        icon={subject.icon}
        text="Tutto quello che impariamo, creiamo e condividiamo."
        color={subject.color}
        size={115}
      />
      <nav className="tile-grid">
        {sections.map(({ id, color, label, icon: Icon }) => (
          <a key={id} href={"#" + id} style={{ backgroundColor: color }}>
            <Icon /> {label.toUpperCase()}
          </a>
        ))}
      </nav>
      {sections.map(({ id, bar, icon: Icon, heading, title, text, action }) => (
        <section key={id}>
          <Bar id={id} color={bar}>
            <Icon /> {heading}
          </Bar>
          <div className={id === "galleria" ? "panel center" : "panel"}>
            <b>{title}</b>
            <br />
            <small>{text}</small>
            <p>
              <Link
                href={{
                  pathname: "/contenuti",
                  query: { classe, materia, tipo: id },
                }}
              >
                {action}
              </Link>
            </p>
          </div>
        </section>
      ))}
      <p className="back">
        <Link href={classHref}>← Torna alle materie della Classe {classe}</Link>
        　|　<Link href="/">HOME</Link>
      </p>
    </SchoolPage>
  );
}
