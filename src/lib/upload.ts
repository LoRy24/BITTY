import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import { areaFor, currentUser, type Role } from "./auth";
import { getClass, getSubject, kinds } from "./catalog";
import { db } from "./db";
import { field } from "./form";
import { deleteObject, saveObject } from "./storage";

const maxFile = 25 * 1024 * 1024;
const maxBody = maxFile + 1024 * 1024;
const images = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
const documents = [
  ...images,
  ".pdf",
  ".doc",
  ".docx",
  ".odt",
  ".txt",
  ".ppt",
  ".pptx",
  ".xls",
  ".xlsx",
];

function go(location: string) {
  return new Response(null, { status: 303, headers: { Location: location } });
}

// Limita anche i trasferimenti senza Content-Length prima di decodificare il multipart.
async function boundedForm(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > maxBody)
    throw new RangeError();
  let bytes = 0;
  const limited = request.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        if (bytes > maxBody) throw new RangeError();
        controller.enqueue(chunk);
      },
    }),
  );
  return new Response(limited, { headers: request.headers }).formData();
}

export async function handleUpload(request: Request, role: Role) {
  const user = await currentUser();
  if (!user) return go("/login");
  if (role !== user.role)
    return new Response("Accesso negato.", { status: 403 });
  const origin = request.headers.get("origin");
  if (
    request.headers.get("sec-fetch-site") === "cross-site" ||
    (origin && new URL(origin).host !== request.headers.get("host"))
  ) {
    return new Response("Origine non valida.", { status: 403 });
  }
  const area = areaFor(role);
  const invalid = (message: string) =>
    go(area + "?errore=" + encodeURIComponent(message) + "#carica");
  let form: FormData;
  try {
    form = await boundedForm(request);
  } catch {
    return invalid("Caricamento non valido. Il limite è 25 MB per file.");
  }
  const subject = field(form, "materia");
  const kind = field(form, "tipo");
  const schoolClass =
    role === "maestra"
      ? getClass(field(form, "classe"))?.number
      : user.class_number;
  const file = form.get("file");
  if (
    !schoolClass ||
    !getSubject(subject) ||
    !kinds.has(kind) ||
    !(file instanceof File) ||
    !file.size
  ) {
    return invalid("Controlla classe, materia, sezione e file.");
  }
  const filename = file.name.split(/[\\/]/).pop() || "";
  const extension = extname(filename).toLowerCase();
  if (!(kind === "galleria" ? images : documents).includes(extension))
    return invalid("Formato non consentito per questa sezione.");
  if (file.size > maxFile) return invalid("Il limite è 25 MB per file.");
  const owner = role === "studente" ? user.id : null;
  const key = `${owner ? "studenti/" + owner : "classi/" + schoolClass}/${subject}/${randomUUID()}${extension}`;
  await saveObject(key, Buffer.from(await file.arrayBuffer()));
  try {
    await db.query(
      `INSERT INTO materials(owner_id,class_number,subject,kind,filename,object_key,description)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [
        owner,
        schoolClass,
        subject,
        kind,
        filename,
        key,
        field(form, "descrizione").trim().slice(0, 300),
      ],
    );
  } catch (error) {
    // Verifica l'esito anche se la connessione cade subito dopo l'INSERT.
    const exists = await db.query(
      "SELECT 1 FROM materials WHERE object_key = $1",
      [key],
    );
    if (!exists.rowCount) await deleteObject(key);
    throw error;
  }
  return go(area);
}
