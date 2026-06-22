import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "@/shared";

export const createTestStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
    },
  });

export type TestStore = ReturnType<typeof createTestStore>;
export type TestDispatch = TestStore["dispatch"];
export type TestState = ReturnType<TestStore["getState"]>;