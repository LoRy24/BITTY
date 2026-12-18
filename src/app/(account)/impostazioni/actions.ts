"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import sharp from "sharp";
import {
  hashPassword,
  minimumPasswordLength,
  requireUser,
  sameSecret,
  sessionHash,
  usernamePattern,
} from "@/lib/auth";
import { db } from "@/lib/db";
import { field } from "@/lib/form";
import { deleteObject, saveObject } from "@/lib/storage";

async function resizePhoto(file: File) {
  // Limita i pixel decodificati e rimuove i metadati della foto originale.
  const image = sharp(Buffer.from(await file.arrayBuffer()), {
    limitInputPixels: 40_000_000,
  });
  const { format } = await image.metadata();
  if (!["jpeg", "png", "webp"].includes(format)) return null;
  return image
    .rotate()
    .resize(256, 256, { fit: "cover" })
    .webp({ quality: 86 })
    .toBuffer();
}

async function discardPhoto(id: string) {
  try {
    await deleteObject("avatar/" + id);
  } catch (error) {
    console.error("Eliminazione foto non riuscita", id, error);
  }
}

export async function saveProfile(form: FormData) {
  const user = await requireUser();
  const name = field(form, "name").trim();
  const username = field(form, "username").trim();
  if (name.length > 80)
    return { error: "Il nome può contenere al massimo 80 caratteri." };
  if (!usernamePattern.test(username))
    return {
      error:
        "Usa da 3 a 24 lettere, numeri, punti, trattini o underscore per lo username.",
    };

  const file = form.get("photo");
  let avatarId = user.avatar_id;
  if (file instanceof File && file.size > 0) {
    if (file.size > 5 * 1024 * 1024)
      return { error: "Scegli una foto di massimo 5 MB." };
    const bytes = await resizePhoto(file).catch(() => null);
    if (!bytes) return { error: "Scegli una foto JPG, PNG o WebP valida." };
    avatarId = randomUUID();
    try {
      await saveObject("avatar/" + avatarId, bytes);
    } catch {
      return { error: "Caricamento della foto non riuscito. Riprova." };
    }
  }

  // Una modifica concorrente non deve sovrascrivere una foto appena salvata.
  try {
    const result = await db.query(
      `UPDATE users SET display_name = $1, username = $2, avatar_id = $3
       WHERE id = $4 AND avatar_id IS NOT DISTINCT FROM $5`,
      [name || null, username, avatarId, user.id, user.avatar_id],
    );
    if (!result.rowCount) {
      if (avatarId && avatarId !== user.avatar_id) await discardPhoto(avatarId);
      return { error: "Il profilo è cambiato. Ricarica la pagina e riprova." };
    }
  } catch (error) {
    if (avatarId && avatarId !== user.avatar_id) {
      const current = await db.query(
        "SELECT 1 FROM users WHERE avatar_id = $1",
        [avatarId],
      );
      if (!current.rowCount) await discardPhoto(avatarId);
    }
    if (error instanceof Error && "code" in error && error.code === "23505") {
      return { error: "Questo username è già in uso." };
    }
    throw error;
  }
  if (user.avatar_id && user.avatar_id !== avatarId)
    await discardPhoto(user.avatar_id);
  revalidatePath("/", "layout");
  return { success: "Profilo aggiornato." };
}

export async function changePassword(form: FormData) {
  const user = await requireUser();
  const password = field(form, "password");
  const min = minimumPasswordLength(user.role);
  if (password.length < min) return { error: `Usa almeno ${min} caratteri.` };
  if (password !== field(form, "confirm"))
    return { error: "Le nuove password non coincidono." };
  const { rows } = await db.query<{ password_hash: string }>(
    "SELECT password_hash FROM users WHERE id = $1",
    [user.id],
  );
  const oldHash = rows[0].password_hash;
  const check = await hashPassword(
    field(form, "current"),
    oldHash.split(":")[0],
  );
  if (!sameSecret(check, oldHash))
    return { error: "La password attuale non è corretta." };

  // Aggiorna la password e chiude le altre sessioni nella stessa operazione.
  const result = await db.query(
    `WITH changed AS (
       UPDATE users SET password_hash = $1 WHERE id = $2 AND password_hash = $3 RETURNING id
     ), revoked AS (
       DELETE FROM sessions USING changed WHERE user_id = changed.id AND token_hash <> $4
     )
     SELECT id FROM changed`,
    [await hashPassword(password), user.id, oldHash, await sessionHash()],
  );
  if (!result.rowCount)
    return { error: "La password è stata modificata. Riprova." };
  return {
    success: "Password aggiornata. Le altre sessioni sono state chiuse.",
  };
}
