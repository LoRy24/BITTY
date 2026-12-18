import Link from "next/link";

export default function Forbidden() {
  return (
    <main className="account-wrap panel">
      <h1>Accesso negato</h1>
      <p>Il tuo account non ha i permessi per accedere a questa sezione.</p>
      <Link href="/account">Torna alla mia area</Link>
    </main>
  );
}
