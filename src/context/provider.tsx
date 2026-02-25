import { userInfo } from "os"
import { createContext, useMemo } from "react";
import { mockCatgory } from "@/shared/mocks/categories";
import { mockCourses } from "@/shared/mocks/courses";
import { mockBecomeInstructor } from "@/shared/mocks/instructor";
import { mockUserInstructors } from "@/shared/mocks/users";

interface MockContextType{
    categories: typeof mockCatgory;
    courses: typeof mockCourses;
    instructors: typeof mockBecomeInstructor;
    user: typeof mockUserInstructors;
} 

export const MockContext = createContext<MockContextType | null>(null);

interface AppProviderProps {
    children: React.ReactNode;
}

export const MockContextProvider = ({ children }: AppProviderProps) => {            
    const value = useMemo(() => ({
            categories: mockCatgory,
            courses: mockCourses,
            instructors: mockBecomeInstructor,
            user: mockUserInstructors,
        }), []);
        return <MockContext.Provider value={value}>{children}</MockContext.Provider>;
    };


