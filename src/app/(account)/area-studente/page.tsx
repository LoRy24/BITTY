import { requireUser } from "@/lib/auth";
import { myMaterials } from "@/lib/materials";
import { MaterialList, UploadForm } from "@/components/Materials";

export const metadata = { title: "Area studente" };
export default async function StudentArea({
  searchParams,
}: PageProps<"/area-studente">) {
  const user = await requireUser("studente");
  const { rows } = await myMaterials(user);
  return (
    <>
      <h1>Il mio spazio · {user.display_name ?? user.username}</h1>
      <p>
        Classe {user.class_number} · Qui trovi soltanto i file caricati dal tuo
        account.
      </p>
      <UploadForm role="studente" error={(await searchParams).errore} />
      <h2>I miei caricamenti</h2>
      <MaterialList
        rows={rows}
        columns={["subject", "filename", "description", "created_at"]}
        empty="Non hai ancora caricato file."
      />
    </>
  );
}
