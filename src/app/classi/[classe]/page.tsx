import Link from "next/link";
import { notFound } from "next/navigation";
import { Network, Lightbulb } from "lucide-react";
import { Banner, Bar, SchoolPage } from "@/components/Site";
import { classes, getClass, subjects } from "@/lib/catalog";

type Props = PageProps<"/classi/[classe]">;
export const dynamicParams = false;
export const generateStaticParams = () =>
  classes.map((c) => ({ classe: String(c.number) }));
export async function generateMetadata({ params }: Props) {
  return { title: "Classe " + (await params).classe };
}

export default async function ClassPage({ params }: Props) {
  const { classe } = await params;
  const item = getClass(classe);
  if (!item) notFound();
  return (
    <SchoolPage crumbs={[{ label: `Classe ${classe}` }]}>
      <Banner
        eyebrow="LA TUA CLASSE · IL TUO SPAZIO"
        title={`CLASSE ${classe}`}
        text="Scegli una materia dalla ragnatela qui sotto."
        color={item.color}
      />
      <Bar>
        <Network /> La ragnatela delle materie
      </Bar>
      <nav className="tile-grid subjects">
        {subjects.map(({ slug, icon: Icon, name, color }) => (
          <Link
            key={slug}
            href={`/classi/${classe}/${slug}`}
            style={{ backgroundColor: color }}
          >
            <Icon size={24} />
            <br />
            {name.toUpperCase()}
          </Link>
        ))}
      </nav>
      <div className="panel center">
        <b>
          <Lightbulb /> Il consiglio di Bitty
        </b>
        <br />
        <small>
          Clicca su una materia per trovare fotografie, documenti e attività
          della Classe {classe}.
        </small>
      </div>
      <p className="back">
        <Link href="/#rete">← Torna alla ragnatela principale</Link>
      </p>
    </SchoolPage>
  );
}
