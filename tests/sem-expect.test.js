import { inject, test } from "vitest";

test("a home responde", async () => {
  await fetch(inject("baseUrl"));
});
