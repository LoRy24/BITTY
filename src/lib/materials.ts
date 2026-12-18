import { db } from "./db";
import type { User } from "./auth";

export type Material = {
  id: number;
  owner_id: number | null;
  class_number: number;
  subject: string;
  kind: string;
  filename: string;
  object_key: string;
  description: string;
  created_at: Date;
  username?: string;
};
export function myMaterials(user: User) {
  return db.query<Material>(
    "SELECT * FROM materials WHERE owner_id = $1 ORDER BY id DESC",
    [user.id],
  );
}
export function mayViewClass(user: User, schoolClass: number) {
  return user.role === "maestra" || user.class_number === schoolClass;
}

export function classMaterials(
  schoolClass: number,
  subject: string,
  kind: string | null,
  limit: number | null = null,
) {
  return db.query<Material>(
    `SELECT * FROM materials
     WHERE owner_id IS NULL AND class_number = $1 AND subject = $2
     AND ($3::text IS NULL OR kind = $3) ORDER BY id DESC LIMIT $4`,
    [schoolClass, subject, kind, limit],
  );
}
export async function teacherMaterials() {
  const [students, shared] = await Promise.all([
    db.query<Material>(`SELECT m.*, u.username FROM materials m JOIN users u ON u.id = m.owner_id
      ORDER BY m.id DESC LIMIT 200`),
    db.query<Material>(
      "SELECT * FROM materials WHERE owner_id IS NULL ORDER BY id DESC LIMIT 100",
    ),
  ]);
  return { students: students.rows, shared: shared.rows };
}

// Lo stesso URL di download può essere aperto direttamente, senza passare dagli elenchi.
export function mayDownload(user: User, material: Material) {
  return material.owner_id === null
    ? mayViewClass(user, material.class_number)
    : user.role === "maestra" || user.id === material.owner_id;
}
