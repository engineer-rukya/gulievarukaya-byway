import { useState } from "react";
import { createRandomCourse } from "../model/testFakerDate";
import style from "./testPage.module.scss";
import type { TestCourse } from "@/shared/store/types";

export function TestPage() {
    const [courses, setCourses] = useState<Omit<TestCourse, "id">[]>([]);
    const generateCourses = () => {
        const data = Array.from({ length: 5 }, () => createRandomCourse());
        setCourses(data);
    };
    const clearCourses = () => {
        setCourses([]);
    };
    const removeLastCourse = () => {
        setCourses((prev) => prev.slice(0, -1));
    };
    return (
        <div>
            <h1 className={style.title}>Playground</h1>

            <div className={style.buttons}>
                <button onClick={generateCourses}>
                    Сгенерировать курсы
                </button>

                <button onClick={clearCourses}>
                    Очистить коллекцию
                </button>

                <button onClick={removeLastCourse}>
                    Удалить последний
                </button>
            </div>
            <div>
                {courses.map((course, index) => (
                    <div key={index}>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <span>{course.price}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}