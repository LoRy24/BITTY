import {
  Download,
  FileSpreadsheet,
  FileText,
  Presentation,
} from "lucide-react";
import type { Material } from "@/lib/materials";

const dateFormat = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Europe/Rome",
});

function documentStyle(extension: string) {
  switch (extension) {
    case "XLS":
    case "XLSX":
      return { icon: FileSpreadsheet, color: "mint" };
    case "PPT":
    case "PPTX":
      return { icon: Presentation, color: "gold" };
    case "PDF":
      return { icon: FileText, color: "pink" };
    default:
      return { icon: FileText, color: "blue" };
  }
}

export function MaterialCards({ rows }: { rows: Material[] }) {
  return (
    <ul className="material-cards">
      {rows.map((row) => {
        const extension = row.filename.split(".").pop()?.toUpperCase() ?? "";
        const { icon: Icon, color } = documentStyle(extension);
        const href = `/file/${row.id}`;
        return (
          <li key={row.id}>
            <a className="material-card" href={href} download>
              {row.kind === "galleria" ? (
                <img
                  className="material-photo"
                  src={href + "?anteprima=1"}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <span className={`document-icon ${color}`}>
                  <Icon size={25} />
                  {extension}
                </span>
              )}
              <strong title={row.filename}>{row.filename}</strong>
              {row.description && (
                <span className="material-summary">{row.description}</span>
              )}
              <span className="material-actions">
                <time dateTime={row.created_at.toISOString()}>
                  {dateFormat.format(row.created_at)}
                </time>
                <span>
                  <Download size={16} /> Scarica
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
