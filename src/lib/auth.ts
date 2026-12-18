import { cache } from "react";
import { cookies } from "next/headers";
import { forbidden, redirect } from "next/navigation";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { db } from "./db";

export type Role = "studente" | "maestra";
export type User = {
  display_name: string | null;
  avatar_id: string | null;
  id: number;
  username: string;
  role: Role;
  class_number: number | null;
};
export const areaFor = (role: Role) =>
  role === "maestra" ? "/area-maestre" : "/area-studente";
const cookieName = "bitty_session";
const sessionDays = 7;
const digest = (text: string) => createHash("sha256").update(text).digest();
export const sameSecret = (a: string, b: string) =>
  timingSafeEqual(digest(a), digest(b));
const derive = promisify(scrypt);

export async function hashPassword(
  password: string,
  salt = randomBytes(16).toString("hex"),
) {
  const key = (await derive(password, salt, 64)) as Buffer;
  return salt + ":" + key.toString("hex");
}

export const usernamePattern = /^[A-Za-z0-9_.-]{3,24}$/;
export function minimumPasswordLength(role: Role) {
  return role === "maestra" ? 12 : 10;
}

export async function sessionHash() {
  const token = (await cookies()).get(cookieName)?.value;
  return token ? digest(token).toString("hex") : null;
}

export const currentUser = cache(async (): Promise<User | null> => {
  const hash = await sessionHash();
  if (!hash) return null;
  const { rows } = await db.query<User>(
    `SELECT u.id, u.username, u.display_name, u.avatar_id, u.role, u.class_number FROM users u
     JOIN sessions s ON s.user_id = u.id WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hash],
  );
  return rows[0] ?? null;
});

export async function requireUser(role?: Role) {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (role && user.role !== role) forbidden();
  return user;
}

export async function startSession(user: Pick<User, "id" | "role">) {
  const token = randomBytes(32).toString("hex");
  await db.query("DELETE FROM sessions WHERE expires_at <= now()");
  await db.query(
    "INSERT INTO sessions(token_hash, user_id, expires_at) VALUES ($1, $2, now() + $3 * interval '1 day')",
    [digest(token).toString("hex"), user.id, sessionDays],
  );
  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionDays * 86400,
  });
  redirect(areaFor(user.role));
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token)
    await db.query("DELETE FROM sessions WHERE token_hash = $1", [
      digest(token).toString("hex"),
    ]);
  jar.delete(cookieName);
}

export async function hasTeacher() {
  const result = await db.query(
    "SELECT 1 FROM users WHERE role = 'maestra' LIMIT 1",
  );
  return result.rows.length > 0;
}
