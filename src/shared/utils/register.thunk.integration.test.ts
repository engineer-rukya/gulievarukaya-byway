import { vi, test, expect, beforeEach, describe } from "vitest";
import { authAPI, registerThunk } from "@/shared";
import { createTestStore } from "./createTestStore";

vi.mock("@/shared/api/authAPI");

describe("registerThunk integration", () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
    vi.clearAllMocks();
  });

  test("should set user and isAuth=true after successful registration", async () => {
    vi.mocked(authAPI.register).mockResolvedValue({
      uid: "user-2",
      email: "new@test.com",
    } as Awaited<ReturnType<typeof authAPI.register>>);

    await store.dispatch(
      registerThunk({
        email: "new@test.com",
        password: "123456",
      }),
    );

    const state = store.getState();

    expect(state.auth.user).toEqual({
      uid: "user-2",
      email: "new@test.com",
    });

    expect(state.auth.isAuth).toBe(true);
  });
});
