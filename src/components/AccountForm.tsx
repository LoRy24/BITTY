import { SelectField } from "./SelectField";
import { minimumPasswordLength } from "@/lib/auth";
import { BittyWeb } from "./BittyWeb";
import Link from "next/link";
import { createAccount, login } from "@/app/account-actions";
import { classes } from "@/lib/catalog";

export function ClassSelect({ label }: { label: string }) {
  return (
    <SelectField
      name="classe"
      label={label}
      options={classes.map(({ number }) => ({
        value: String(number),
        label: "Classe " + number,
      }))}
    />
  );
}

const forms = {
  login: ["Accedi a BITTY", "Accedi"],
  register: ["Registrazione studente", "Crea account studente"],
  "setup-maestra": [
    "Prima configurazione · Account maestra",
    "Crea account maestra",
  ],
  "crea-maestra": ["Crea account maestra", "Crea account"],
};

export function AccountForm({
  mode,
  error,
}: {
  mode: keyof typeof forms;
  error?: string | string[];
}) {
  const signingIn = mode === "login";
  const min = minimumPasswordLength(
    mode === "register" ? "studente" : "maestra",
  );
  const [title, button] = forms[mode];
  const action = mode === "login" ? login : createAccount.bind(null, mode);
  return (
    <section className="auth-shell">
      <BittyWeb />
      <div className="auth-form">
        <h1>{title}</h1>
        {mode === "register" && <p>Crea il tuo spazio personale su BITTY.</p>}
        {mode === "setup-maestra" && (
          <p>
            Crea il primo account responsabile con il codice di configurazione
            fornito da chi gestisce il portale.
          </p>
        )}
        {typeof error === "string" && (
          <p className="alert" role="alert">
            {error}
          </p>
        )}
        <form action={action}>
          {mode === "setup-maestra" && (
            <label>
              Codice di prima configurazione
              <input type="password" name="token" autoComplete="off" required />
            </label>
          )}
          <label>
            Nome utente
            <input
              name="username"
              autoComplete="username"
              size={35}
              minLength={3}
              maxLength={24}
              pattern="[A-Za-z0-9_.\-]{3,24}"
              title="Da 3 a 24 lettere, numeri, punti, trattini o underscore"
              required
            />
          </label>
          <label>
            Password{!signingIn && ` (almeno ${min} caratteri)`}
            <input
              type="password"
              autoComplete={signingIn ? "current-password" : "new-password"}
              name="password"
              size={35}
              minLength={signingIn ? undefined : min}
              required
            />
          </label>
          {mode === "register" && <ClassSelect label="La tua classe" />}
          <button className="btn">{button}</button>
        </form>
        {signingIn && (
          <p>
            Non hai un account?{" "}
            <Link href="/register">Registrati come studente</Link>.
          </p>
        )}
        {mode === "register" && (
          <p>
            Sei un’insegnante? Il primo account maestra si crea dalla
            configurazione iniziale.
          </p>
        )}
      </div>
    </section>
  );
}
