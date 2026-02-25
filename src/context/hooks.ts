import { useContext } from "react";
import { invariant } from "storybook/internal/common";
import { MockContext } from "./provider";
import { mockUserInstructors } from "@/shared/mocks/users";


export function useMockContext() {
    const context = useContext(MockContext);
    invariant(context, "MockContext should be provider");
    return context;
}
