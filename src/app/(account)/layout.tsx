import Link from "next/link";
import { logout } from "@/app/account-actions";
import { currentUser, areaFor } from "@/lib/auth";
import { BackHome } from "@/components/Site";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  return (
    <>
      <header className="inner-header">
        <Link href="/" className="brand">
          <span>
            <strong>BITTY</strong>
            <small>IL PORTALE SCOLASTICO</small>
          </span>
        </Link>
        <nav className="inner-nav" aria-label="Account">
          <Link href="/">HOME</Link>
          {user ? (
            <>
              <Link href={areaFor(user.role)}>LA MIA AREA</Link>
              <form action={logout}>
                <button>ESCI</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">ACCEDI</Link>
              <Link href="/register">REGISTRATI</Link>
            </>
          )}
        </nav>
      </header>
      <main className="account-wrap">
        {children}
        <BackHome />
      </main>
    </>
  );
}
