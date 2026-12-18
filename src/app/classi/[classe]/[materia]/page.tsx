import Link from "next/link";
import { notFound } from "next/navigation";
import { SchoolPage, Banner, Bar, tint } from "@/components/Site";
import { currentUser } from "@/lib/auth";
import { classMaterials, mayViewClass } from "@/lib/materials";
import { MaterialCards } from "@/components/MaterialCards";
import { ArrowRight, LockKeyhole } from "lucide-react";
import {
  classes,
  getClass,
  getSubject,
  sections,
  subjects,
} from "@/lib/catalog";

type Props = PageProps<"/classi/[classe]/[materia]">;
export const dynamicParams = false;
export const generateStaticParams = () =>
  classes.flatMap((c) =>
    subjects.map((s) => ({ classe: String(c.number), materia: s.slug })),
  );
export async function generateMetadata({ params }: Props) {
  const { materia } = await params;
  return { title: getSubject(materia)?.name ?? "Materia" };
}
export default async function SubjectPage({ params }: Props) {
  const { classe, materia } = await params;
  const subject = getSubject(materia);
  const schoolClass = getClass(classe);
  if (!subject || !schoolClass) notFound();
  const user = await currentUser();
  const canRead = user && mayViewClass(user, schoolClass.number);
  const blocks = await Promise.all(
    sections.map(async (section) => {
      const kind = section.id === "recenti" ? null : section.id;
      const rows = canRead
        ? (await classMaterials(schoolClass.number, materia, kind, 3)).rows
        : [];
      return { ...section, rows };
    }),
  );
  const classHref = `/classi/${classe}`;
  return (
    <SchoolPage
      crumbs={[
        { label: "Classe " + classe, href: classHref },
        { label: subject.name },
      ]}
    >
      <Banner
        eyebrow={`CLASSE ${classe} · MATERIA`}
        title={subject.name}
        icon={subject.icon}
        text="Tutto quello che impariamo, creiamo e condividiamo."
        color={subject.color}
        size={115}
      />
      {canRead ? (
        <>
          <nav className="tile-grid">
            {sections.map(({ id, color, label, icon: Icon }) => (
              <a key={id} href={"#" + id} style={tint(color)}>
                <Icon /> {label}
              </a>
            ))}
          </nav>
          {blocks.map(({ id, bar, icon: Icon, heading, empty, rows }) => (
            <section key={id} id={id} aria-labelledby={id + "-title"}>
              <div className="materials-heading">
                <Bar id={id + "-title"} color={bar}>
                  <Icon /> {heading}
                </Bar>
                {rows.length > 0 && (
                  <Link
                    aria-label={`Mostra tutto · ${heading}`}
                    href={{
                      pathname: "/contenuti",
                      query: { classe, materia, tipo: id },
                    }}
                  >
                    Mostra tutto <ArrowRight size={17} />
                  </Link>
                )}
              </div>
              {rows.length ? (
                <MaterialCards rows={rows} />
              ) : (
                <p className="no-materials">{empty}</p>
              )}
            </section>
          ))}
        </>
      ) : (
        <p className="access-note">
          <LockKeyhole size={18} />
          {user ? (
            "Puoi consultare i materiali della tua classe."
          ) : (
            <Link href="/login">
              Accedi per vedere i materiali della tua classe
            </Link>
          )}
        </p>
      )}
      <p className="back">
        <Link href={classHref}>← Torna alle materie della Classe {classe}</Link>
      </p>
    </SchoolPage>
  );
}
