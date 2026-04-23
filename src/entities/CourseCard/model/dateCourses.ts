import { seedDatabase } from "@/shared/api/database";
import { coverImg } from "@/assets";

export const mockCourses = [
  {
    id: "1",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: "2",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: "3",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: "4",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: "5",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
  {
    id: "6",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: coverImg,
  },
];

export const dateCourses = async () => {
  await seedDatabase("courses", mockCourses, "Courses");
};
