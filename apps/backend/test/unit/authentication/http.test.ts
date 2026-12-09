import { describe, expect, it } from "vitest";
import { Elysia } from "elysia";
import type {
  AuthResult,
  AuthenticationService,
  User,
} from "@repo/contracts";
import { authRoutes } from "../../../src/modules/authentication/http";

function createMockAuthService(): AuthenticationService {
  const user: User = {
    id: "user-1",
    email: "user@example.com",
    name: "Test User",
    createdAt: new Date("2026-01-01T00:00:00.000Z"),
  };
  const authResult: AuthResult = {
    user,
    tokens: {
      accessToken: "access-token",
      refreshToken: "refresh-token",
    },
    accessToken: "access-token",
    refreshToken: "refresh-token",
  };

  return {
    register: async () => authResult,
    verifyCredentials: async () => authResult,
    getUserProfile: async () => user,
    logout: async () => undefined,
    logoutAll: async () => undefined,
    refresh: async () => authResult,
  };
}

describe("authRoutes runtime body validation", () => {
  it("rejects invalid /auth/register body with 422", async () => {
    const app = new Elysia().use(
      authRoutes({ authService: createMockAuthService() })
    );

    const response = await app.handle(
      new Request("http://localhost/auth/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: "user@example.com" }),
      })
    );

    expect(response.status).toBe(422);
  });

  it("rejects invalid /auth/login body with 422", async () => {
    const app = new Elysia().use(
      authRoutes({ authService: createMockAuthService() })
    );

    const response = await app.handle(
      new Request("http://localhost/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: 123, password: "secret" }),
      })
    );

    expect(response.status).toBe(422);
  });

  it("rejects non-string refreshToken in /auth/logout body with 422", async () => {
    const app = new Elysia().use(
      authRoutes({ authService: createMockAuthService() })
    );

    const response = await app.handle(
      new Request("http://localhost/auth/logout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refreshToken: 12345 }),
      })
    );

    expect(response.status).toBe(422);
  });

  it("rejects non-string refreshToken in /auth/refresh body with 422", async () => {
    const app = new Elysia().use(
      authRoutes({ authService: createMockAuthService() })
    );

    const response = await app.handle(
      new Request("http://localhost/auth/refresh", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refreshToken: { nested: true } }),
      })
    );

    expect(response.status).toBe(422);
  });

  it("accepts valid /auth/logout and /auth/refresh bodies", async () => {
    const app = new Elysia().use(
      authRoutes({ authService: createMockAuthService() })
    );

    const logoutRes = await app.handle(
      new Request("http://localhost/auth/logout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refreshToken: "refresh-token" }),
      })
    );
    expect(logoutRes.status).toBe(200);

    const refreshRes = await app.handle(
      new Request("http://localhost/auth/refresh", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ refreshToken: "refresh-token" }),
      })
    );
    expect(refreshRes.status).toBe(200);
  });
});
