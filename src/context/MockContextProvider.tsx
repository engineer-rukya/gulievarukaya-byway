import { useMemo } from "react";
import { AppContext } from "./AppContext";
import { mockBecomeInstructor } from "@/shared";

export const MockContextProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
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
};