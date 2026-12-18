import { AccountForm } from "@/components/AccountForm";

export const metadata = { title: "Registrazione" };

export default async function Page({ searchParams }: PageProps<"/register">) {
  return <AccountForm mode="register" error={(await searchParams).errore} />;
}
