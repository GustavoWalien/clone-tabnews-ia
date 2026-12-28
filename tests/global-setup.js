import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const SERVER_TIMEOUT = 30_000;

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Executa o Next.js diretamente pelo Node, sem npm no meio, para que o sinal
// de encerramento chegue ao próprio servidor.
function runNext(...args) {
  return spawn(process.execPath, [nextBin, ...args], {
    stdio: "inherit",
    // O Vitest define NODE_ENV como "test", mas aqui testamos a produção.
    env: { ...process.env, NODE_ENV: "production" },
  });
}

// O banco continua ligado no fim, pois é o mesmo usado no desenvolvimento.
async function startDatabase() {
  const [code] = await once(
    spawn("npm", ["run", "db:up"], { stdio: "inherit" }),
    "exit",
  );
  if (code !== 0) throw new Error("Não foi possível subir o banco de dados.");
}

async function build() {
  const [code] = await once(runNext("build"), "exit");
  if (code !== 0) throw new Error("O build do Next.js falhou.");
}

async function getFreePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

const hasExited = (child) =>
  child.exitCode !== null || child.signalCode !== null;

async function waitForServer(server, url) {
  const deadline = Date.now() + SERVER_TIMEOUT;

  while (Date.now() < deadline) {
    if (hasExited(server)) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      await sleep(200);
    }
  }

  throw new Error(`O servidor não respondeu em ${SERVER_TIMEOUT / 1000}s.`);
}

async function stopServer(server) {
  if (hasExited(server)) return;

  const exited = once(server, "exit");
  server.kill("SIGTERM");
  const forceKill = setTimeout(() => server.kill("SIGKILL"), 5000);
  await exited;
  clearTimeout(forceKill);
}

export default async function setup(project) {
  await startDatabase();
  await build();

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const server = runNext("start", "-H", "127.0.0.1", "-p", String(port));

  try {
    await waitForServer(server, baseUrl);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(server);
}
