import { expect, test, vi } from "vitest";

// Erros propositais para conferir se o CI bloqueia o merge.
const naoUsada = "variável não usada";

test("usa um mock", () => {
  const mock = vi.fn(() => 42);

  expect(mock()).toBe(42);
});

test("tem um expect que nunca é executado", () => {
  const rows = [];

  rows.forEach((row) => expect(row).toBeDefined());
});
