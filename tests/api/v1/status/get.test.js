import { Client } from "pg";
import { afterAll, beforeAll, expect, inject, test } from "vitest";

const statusUrl = `${inject("baseUrl")}/api/v1/status`;

// Conexões abertas direto no banco, para conferir a resposta da rota.
const clients = Array.from(
  { length: 3 },
  () =>
    new Client({
      host: process.env.POSTGRES_HOST,
      port: process.env.POSTGRES_PORT,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    }),
);

beforeAll(() => Promise.all(clients.map((client) => client.connect())));
afterAll(() => Promise.all(clients.map((client) => client.end())));

test("GET /api/v1/status retorna a data e a hora atual", async () => {
  const before = Date.now();
  const response = await fetch(statusUrl);
  const after = Date.now();

  expect(response.status).toBe(200);

  const { updated_at: updatedAt } = await response.json();
  const timestamp = Date.parse(updatedAt);

  expect(new Date(timestamp).toISOString()).toBe(updatedAt);
  expect(timestamp).toBeGreaterThanOrEqual(before);
  expect(timestamp).toBeLessThanOrEqual(after);
});

test("GET /api/v1/status retorna os dados reais do banco", async () => {
  const response = await fetch(statusUrl);
  expect(response.status).toBe(200);

  const { database } = (await response.json()).dependencies;
  const { rows } = await clients[0].query("SHOW max_connections");

  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(Number(rows[0].max_connections));

  // As conexões deste teste mais a da própria rota.
  expect(database.opened_connections).toBeGreaterThanOrEqual(
    clients.length + 1,
  );
  expect(database.opened_connections).toBeLessThanOrEqual(
    database.max_connections,
  );
});
