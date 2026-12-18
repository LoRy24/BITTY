import { ClassSelect } from "./AccountForm";
import { kinds, getSubject, subjects } from "@/lib/catalog";
import type { Material } from "@/lib/materials";
import type { Role } from "@/lib/auth";

export function UploadForm({
  role,
  error,
}: {
  role: Role;
  error?: string | string[];
}) {
  const teacher = role === "maestra";
  return (
    <section
      className={teacher ? "panel upload teacher" : "panel upload"}
      id="carica"
    >
      <h2>
        {teacher ? "Pubblica materiale per una classe" : "Carica un tuo lavoro"}
      </h2>
      {typeof error === "string" && (
        <p role="alert" className="alert">
          {error}
        </p>
      )}
      <form
        method="post"
        action={"/upload-" + role}
        encType="multipart/form-data"
      >
        {teacher && <ClassSelect label="Classe destinataria" />}
        <label>
          Materia
          <select name="materia">
            {subjects.map((s) => (
              <option value={s.slug} key={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          {teacher ? "Sezione" : "Tipo di file"}
          <select name="tipo">
            {teacher ? (
              [...kinds].map(([value, label]) => (
                <option value={value} key={value}>
                  {label}
                </option>
              ))
            ) : (
              <>
                <option value="download">Compito / documento</option>
                <option value="galleria">Fotografia</option>
              </>
            )}
          </select>
        </label>
        <label>
          Descrizione (facoltativa)
          <input name="descrizione" size={45} maxLength={300} />
        </label>
        <label>
          File
          <input
            type="file"
            name="file"
            required
            accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.doc,.docx,.odt,.txt,.ppt,.pptx,.xls,.xlsx"
          />
        </label>
        <p>
          <small>
            Massimo 25 MB per file. Per la galleria scegli JPG, PNG, GIF o WEBP.
          </small>
        </p>
        <button>
          {teacher ? "PUBBLICA PER LA CLASSE" : "CARICA NEL MIO SPAZIO"}
        </button>
      </form>
    </section>
  );
}

type Column =
  | "username"
  | "class_number"
  | "subject"
  | "filename"
  | "description"
  | "created_at";
const labels: Record<Column, string> = {
  username: "Studente",
  class_number: "Classe",
  subject: "Materia",
  filename: "File",
  description: "Descrizione",
  created_at: "Data",
};
const dateFormat = new Intl.DateTimeFormat("it-IT", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "Europe/Rome",
});
function value(row: Material, key: Column) {
  if (key === "subject") return getSubject(row.subject)?.name ?? row.subject;
  if (key === "created_at") return dateFormat.format(row.created_at);
  return row[key];
}
export function MaterialList({
  rows,
  columns,
  empty,
}: {
  rows: Material[];
  columns: Column[];
  empty: string;
}) {
  if (!rows.length) return <p>{empty}</p>;
  return (
    <div className="table-scroll">
      <table className="materials">
        <thead>
          <tr>
            {columns.map((key) => (
              <th key={key} scope="col">
                {labels[key]}
              </th>
            ))}
            <th scope="col">Download</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((key) => (
                <td key={key}>{value(row, key)}</td>
              ))}
              <td>
                <a href={`/file/${row.id}`}>Scarica</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
