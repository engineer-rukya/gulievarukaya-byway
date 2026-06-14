import { selectCourseById } from "./selectors";
import { describe, test, expect } from "vitest";

const mockState = {
  courses: {
    data: [
      { id: "1", title: "JS", price: 100 },
      { id: "2", title: "React", price: 200 },
    ],
  },
};

describe("selectCourseById", () => {
  test("returns correct course by id", () => {
    const result = selectCourseById(mockState, "2");

    expect(result).toEqual({
      id: "2",
      title: "React",
      price: 200,
    });
  });

  test("returns undefined if course not found", () => {
    const result = selectCourseById(mockState, "999");

    expect(result).toBeUndefined();
  });
});
