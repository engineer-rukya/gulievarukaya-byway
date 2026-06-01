import { createContext } from "react";
import type { mockBecomeInstructor } from "@/shared";

export interface MockContextType {
  instructors: typeof mockBecomeInstructor;
}

export const AppContext = createContext<MockContextType | null>(null);
