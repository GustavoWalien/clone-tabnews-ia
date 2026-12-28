import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";
import prettier from "eslint-config-prettier/flat";

const noMocks =
  "Não use mocks: os testes acessam o servidor e o banco de verdade.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    ...vitest.configs.recommended,
    files: ["tests/**/*.test.js"],
  },
  {
    // Inclui os arquivos de apoio, além dos testes.
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: noMocks,
          doMock: noMocks,
          mockObject: noMocks,
          importMock: noMocks,
          fn: noMocks,
          spyOn: noMocks,
          stubGlobal: noMocks,
          stubEnv: noMocks,
          useFakeTimers: noMocks,
          setSystemTime: noMocks,
        },
      ],
    },
  },
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
