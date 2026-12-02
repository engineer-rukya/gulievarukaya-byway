import { useMemo } from "react";
import { AppContext } from "./AppContext";
import { mockBecomeInstructor } from "@/shared";

interface Props {
    children: React.ReactNode;
}

export function MockContextProvider({ children }: Props) {
    const value = useMemo(
        () => ({
            instructors: mockBecomeInstructor,
        }),
        []
    );

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}