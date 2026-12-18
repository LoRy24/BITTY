import { forbidden, notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getClass, getSubject, kinds } from "@/lib/catalog";
import { classMaterials } from "@/lib/materials";
import { MaterialList } from "@/components/Materials";

export const metadata = { title: "Materiali della classe" };
export default async function Contents({
  searchParams,
}: PageProps<"/contenuti">) {
  const user = await requireUser();
  const {
    classe = "1",
    materia = "italiano",
    tipo = "recenti",
  } = await searchParams;
  if (
    typeof classe !== "string" ||
    typeof materia !== "string" ||
    typeof tipo !== "string"
  )
    notFound();
  const schoolClass = getClass(classe);
  const subject = getSubject(materia);
  if (!schoolClass || !subject) notFound();
  if (user.role === "studente" && schoolClass.number !== user.class_number)
    forbidden();
  const result = await classMaterials(
    schoolClass.number,
    materia,
    kinds.has(tipo) ? tipo : null,
  );
  return (
    <>
      <h1>
        Classe {classe} · {subject.name}
      </h1>
      <h2>{kinds.get(tipo) ?? "Caricamenti recenti"}</h2>
      <MaterialList
        rows={result.rows}
        columns={["filename", "description", "created_at"]}
        empty="Non ci sono ancora materiali pubblicati dalle maestre in questa sezione."
      />
    </>
  );
}
