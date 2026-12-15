import { Client } from "pg";

export async function query(queryConfig) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    connectionTimeoutMillis: 5000,
  });

  // Sem este listener, uma queda da conexão derrubaria o processo.
  client.on("error", (error) => console.error(error));

  try {
    await client.connect();
    return await client.query(queryConfig);
  } finally {
    await client.end();
  }
}
