import { logout } from "@/app/account-actions";

export default function Page() {
  return (
    <form className="auth-form" action={logout}>
      <h1>Esci da BITTY</h1>
      <button>ESCI</button>
    </form>
  );
}
