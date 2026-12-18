import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";

const secret = () => randomBytes(32).toString("hex");
try {
  await writeFile(
    ".env",
    [
      "POSTGRES_PASSWORD=" + secret(),
      "S3_ACCESS_KEY=bitty-" + randomBytes(8).toString("hex"),
      "S3_SECRET_KEY=" + secret(),
      "SETUP_TOKEN=" + secret(),
      "",
    ].join("\n"),
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    "Configurazione creata in .env. SETUP_TOKEN serve per la prima maestra.",
  );
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.log("Configurazione .env già presente.");
}
