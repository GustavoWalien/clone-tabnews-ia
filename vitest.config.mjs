import { defineConfig } from "vitest/config";

// O servidor testado roda em modo de produção, no qual o Next.js não carrega
// o .env.development. As variáveis já definidas no ambiente são mantidas.
process.loadEnvFile(new URL(".env.development", import.meta.url));

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/global-setup.js",
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
