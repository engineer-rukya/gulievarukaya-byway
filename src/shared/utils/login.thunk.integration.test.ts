import { vi, test, expect, beforeEach, describe } from "vitest";
import { authAPI, loginThunk } from "@/shared";
import { createTestStore } from "./createTestStore";

vi.mock("@/shared/api/authAPI");

describe("loginThunk integration", () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
    vi.clearAllMocks();
  });

  test("should set user and isAuth=true after successful login", async () => {
    vi.mocked(authAPI.login).mockResolvedValue({
      uid: "user-1",
      email: "test@test.com",
    } as Awaited<ReturnType<typeof authAPI.login>>);
    
    await store.dispatch(
      loginThunk({
        email: "test@test.com",
        password: "123456",
      }),
    );

    const state = store.getState();

    expect(state.auth.user).toEqual({
      uid: "user-1",
      email: "test@test.com",
    });

    expect(state.auth.isAuth).toBe(true);
  });
});
