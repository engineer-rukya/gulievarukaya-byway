import { seedDatabase } from "@/shared";

export const mockCourses = [
  {
    id: "1",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
  {
    id: "2",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
  {
    id: "3",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
  {
    id: "4",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
  {
    id: "5",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
  {
    id: "6",
    title: "TypeScript Pro",
    discription: "Beginner’s Guide to Design",
    price: 3990,
    courseImgUrl: "/cover.png",
  },
];

export const dateCourses = async () => {
  await seedDatabase("courses", mockCourses, "Courses");
};
