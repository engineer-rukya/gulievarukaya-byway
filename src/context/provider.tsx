import { createContext, useMemo } from "react";
import {
    mockBecomeInstructor,
} from "@/shared"


interface MockContextType {
    instructors: typeof mockBecomeInstructor;
}

export const AppContext = createContext<MockContextType | null>(null);

interface AppProviderProps {
    children: React.ReactNode;
}

export const MockContextProvider = ({ children }: AppProviderProps) => {
    const value = useMemo(() => ({
        instructors: mockBecomeInstructor,
    }), []);
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
