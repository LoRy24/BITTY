import { logout } from "@/app/account-actions";

export const metadata = { title: "Esci" };

export default function Page() {
  return (
    <form className="auth-form" action={logout}>
      <h1>Esci da BITTY</h1>
      <button className="btn">Esci</button>
    </form>
  );
}
