import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export type Messaggio = {
  id: number;
  testo: string;
  creato_at: Date;
};

export async function initMessaggiTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS messaggi (
      id SERIAL PRIMARY KEY,
      testo TEXT NOT NULL,
      creato_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}

export async function getMessaggi(): Promise<Messaggio[]> {
  await initMessaggiTable();
  const rows = await sql`
    SELECT id, testo, creato_at
    FROM messaggi
    ORDER BY creato_at DESC
  `;
  return rows as Messaggio[];
}

export async function insertMessaggio(testo: string) {
  await initMessaggiTable();
  await sql`
    INSERT INTO messaggi (testo)
    VALUES (${testo})
  `;
}
