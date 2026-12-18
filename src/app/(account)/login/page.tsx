import { AccountForm } from "@/components/AccountForm";

export const metadata = { title: "Accedi" };

export default async function Page({ searchParams }: PageProps<"/login">) {
  return <AccountForm mode="login" error={(await searchParams).errore} />;
}
