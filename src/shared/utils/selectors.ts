import { type Course } from "@/shared";

type State = {
  courses: {
    data: Course[];
  };
};

export const selectCourseById = (state: State, id: string) => {
  return state.courses.data.find((c) => c.id === id);
};
