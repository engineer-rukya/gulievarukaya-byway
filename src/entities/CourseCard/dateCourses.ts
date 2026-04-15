import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "@/firebaseDb";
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
  const colRef = collection(db, "courses");

  const snapshot = await getDocs(colRef);

  if (!snapshot.empty) {
    console.log(" Already seeded, skipping...");
    return;
  }

  for (const item of mockCourses) {
    await addDoc(colRef, item);
  }

  console.log("courses seeded!");
};
