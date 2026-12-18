import { Pool } from "pg";

function createPool() {
  const pool = new Pool({ max: 10, connectionTimeoutMillis: 5000 });
  pool.on("error", (error) =>
    console.error("Connessione PostgreSQL interrotta", error.message),
  );
  return pool;
}

// Riusa connessioni e listener quando Next ricarica i moduli in sviluppo.
const runtime = globalThis as typeof globalThis & { bittyPool?: Pool };
export const db = (runtime.bittyPool ??= createPool());
