import { createContext, useMemo } from "react";
import {
    mockUserInstructors,
    mockBecomeInstructor,
    mockCourses,
    mockCatgory
} from "@/shared"


interface MockContextType {
    categories: typeof mockCatgory;
    courses: typeof mockCourses;
    instructors: typeof mockBecomeInstructor;
    users: typeof mockUserInstructors;
}

export const AppContext = createContext<MockContextType | null>(null);

interface AppProviderProps {
    children: React.ReactNode;
}

export const MockContextProvider = ({ children }: AppProviderProps) => {
    const value = useMemo(() => ({
        categories: mockCatgory,
        courses: mockCourses,
        instructors: mockBecomeInstructor,
        users: mockUserInstructors,
    }), []);
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};


