import { beforeEach } from "vitest";
import { truncateAll } from "./utils/db";

/**
 * Every integration test starts with a clean database. Truncation runs before
 * each individual test so that tests within the same file cannot interfere with
 * one another.
 */
beforeEach(async () => {
  await truncateAll();
});

/**
 * Vitest runs under Node, where `Bun` is undefined. The auth service relies on
 * `Bun.password` for hashing/verification, so provide a minimal test polyfill.
 */
if (typeof (globalThis as Record<string, unknown>).Bun === "undefined") {
  (globalThis as Record<string, unknown>).Bun = {
    password: {
      hash: async (plaintext: string) => `test$${plaintext}`,
      verify: async (plaintext: string, hash: string) => {
        const prefix = "test$";
        if (!hash.startsWith(prefix)) {
          return false;
        }
        return hash.slice(prefix.length) === plaintext;
      },
    },
  };
}
