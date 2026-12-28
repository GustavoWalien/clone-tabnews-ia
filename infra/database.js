import { Client } from "pg";

// Em ambientes como o Preview da Vercel, o banco vem de uma DATABASE_URL
// (ex.: Neon), que exige SSL. Sem ela, usa as credenciais separadas do
// banco local, que não tem SSL.
function getClientConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

export async function query(queryConfig) {
  const client = new Client({
    ...getClientConfig(),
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
