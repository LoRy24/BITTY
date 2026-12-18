import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { teacherMaterials } from "@/lib/materials";
import { MaterialList, UploadForm } from "@/components/Materials";

export const metadata = { title: "Area maestre" };
export default async function TeacherArea({
  searchParams,
}: PageProps<"/area-maestre">) {
  await requireUser("maestra");
  const { students, shared } = await teacherMaterials();
  return (
    <>
      <h1>Area maestre</h1>
      <p>
        Gestione dei materiali condivisi e consultazione dei lavori degli
        studenti.
      </p>
      <UploadForm role="maestra" error={(await searchParams).errore} />
      <h2>Lavori caricati dagli studenti</h2>
      <MaterialList
        rows={students}
        columns={[
          "username",
          "class_number",
          "subject",
          "filename",
          "created_at",
        ]}
        empty="Non ci sono ancora lavori degli studenti."
      />
      <h2>Materiali pubblicati per le classi</h2>
      <MaterialList
        rows={shared}
        columns={["class_number", "subject", "filename", "created_at"]}
        empty="Non hai ancora pubblicato materiali."
      />
      <p>
        <Link href="/crea-maestra">Crea un altro account maestra</Link>
      </p>
    </>
  );
}
