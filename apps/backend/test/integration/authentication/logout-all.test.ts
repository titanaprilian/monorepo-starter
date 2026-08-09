import { describe, expect, it, beforeAll } from "vitest";
import { buildApp, request } from "../../utils/app";
import { authHeaders, loginUser, registerUser } from "../../utils/auth";
import type { App } from "../../utils/app";

describe("POST /auth/logout-all", () => {
  let app: App;

  beforeAll(async () => {
    app = await buildApp();
  });

  it("revokes all sessions and removes the refreshToken cookie", async () => {
    const user = await registerUser(app);
    const secondSession = await loginUser(app, {
      email: user.user.email,
      password: "password123",
    });

    const response = await request(app, {
      method: "POST",
      path: "/auth/logout-all",
      headers: authHeaders(user.accessToken),
    });

    expect(response.status).toBe(200);

    const body = response.body as { data: { success: boolean } };
    expect(body.data.success).toBe(true);

    expect(response.cookies.refreshToken ?? "").toBe("");

    // Indirect proof: every previously-issued refresh token now fails.
    for (const token of [user.refreshToken, secondSession.refreshToken]) {
      const refreshResponse = await request(app, {
        method: "POST",
        path: "/auth/refresh",
        body: { refreshToken: token },
      });

      expect(refreshResponse.status).toBe(401);

      const refreshBody = refreshResponse.body as { error: { code: string } };
      expect(refreshBody.error.code).toBe("UNAUTHORIZED");
    }
  });

  it("returns 401 with UNAUTHORIZED when no bearer token is provided", async () => {
    const response = await request(app, {
      method: "POST",
      path: "/auth/logout-all",
    });

    expect(response.status).toBe(401);

    const body = response.body as { error: { code: string } };
    expect(body.error.code).toBe("UNAUTHORIZED");
  });
});