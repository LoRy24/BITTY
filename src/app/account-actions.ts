"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  endSession,
  hashPassword,
  requireUser,
  sameSecret,
  startSession,
  type User,
  usernamePattern,
  minimumPasswordLength,
} from "@/lib/auth";
import { field, formError } from "@/lib/form";
import { getClass } from "@/lib/catalog";

type AccountMode = "register" | "setup-maestra" | "crea-maestra";

export async function login(form: FormData) {
  const username = field(form, "username").trim();
  const password = field(form, "password");
  const { rows } = await db.query<
    Pick<User, "id" | "role"> & { password_hash: string }
  >(
    "SELECT id, username, role, class_number, password_hash FROM users WHERE lower(username) = lower($1)",
    [username],
  );
  const user = rows[0];
  const salt =
    user?.password_hash.split(":")[0] ?? "00000000000000000000000000000000";
  const hash = await hashPassword(password, salt);
  if (!user || !sameSecret(hash, user.password_hash))
    formError("/login", "Credenziali non corrette.");
  await startSession(user);
}

export async function createAccount(mode: AccountMode, form: FormData) {
  if (!["register", "setup-maestra", "crea-maestra"].includes(mode))
    throw new Error("Operazione non valida");
  const page = "/" + mode;
  const isStudent = mode === "register";
  const role = isStudent ? "studente" : "maestra";
  if (mode === "crea-maestra") await requireUser("maestra");
  if (
    mode === "setup-maestra" &&
    (!process.env.SETUP_TOKEN ||
      !sameSecret(field(form, "token"), process.env.SETUP_TOKEN))
  ) {
    formError(page, "Il codice di prima configurazione non è valido.");
  }
  const username = field(form, "username").trim();
  const password = field(form, "password");
  const schoolClass = getClass(field(form, "classe"));
  if (!usernamePattern.test(username))
    formError(
      page,
      "Usa un nome utente di 3–24 lettere, numeri, punti, trattini o underscore.",
    );
  if (password.length < minimumPasswordLength(role))
    formError(page, "La password è troppo corta.");
  if (isStudent && !schoolClass)
    formError(page, "Seleziona una classe da 1 a 5.");
  const hash = await hashPassword(password);
  const client = await db.connect();
  let user: Pick<User, "id" | "role">;
  try {
    await client.query("BEGIN");
    if (mode === "setup-maestra") {
      // Serializza la verifica e la creazione del primo account responsabile.
      await client.query("SELECT pg_advisory_xact_lock(7042302)");
      const teachers = await client.query(
        "SELECT 1 FROM users WHERE role = 'maestra' LIMIT 1",
      );
      if (teachers.rowCount)
        formError(page, "La prima configurazione è già completata.");
    }
    const result = await client.query<Pick<User, "id" | "role">>(
      `INSERT INTO users(username,password_hash,role,class_number) VALUES ($1,$2,$3,$4)
       RETURNING id,username,role,class_number`,
      [username, hash, role, isStudent ? schoolClass?.number : null],
    );
    user = result.rows[0];
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    if (error instanceof Error && "code" in error && error.code === "23505")
      formError(page, "Nome utente già utilizzato.");
    throw error;
  } finally {
    client.release();
  }
  await startSession(user);
}

export async function logout() {
  await endSession();
  redirect("/login");
}
