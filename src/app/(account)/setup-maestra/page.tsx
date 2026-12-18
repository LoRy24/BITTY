import { AccountForm } from "@/components/AccountForm";
import { hasTeacher } from "@/lib/auth";
export const metadata = { title: "Prima configurazione" };

export default async function Page({
  searchParams,
}: PageProps<"/setup-maestra">) {
  if (await hasTeacher())
    return (
      <h2>
        La configurazione iniziale è completata. Per creare altri account
        maestra accedi all’area maestre.
      </h2>
    );
  return (
    <AccountForm mode="setup-maestra" error={(await searchParams).errore} />
  );
}
