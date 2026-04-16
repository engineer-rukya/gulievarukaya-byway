import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "@/firebaseDb";
import { categoryImgUrl } from "@/assets";

const mockCategory = [
  { title: "Astrology", count: 11, categoryImgUrl },
  { title: "Development", count: 12, categoryImgUrl },
  { title: "Marketing", count: 13, categoryImgUrl },
  { title: "Physics", count: 14, categoryImgUrl },
  { title: "Chemistry", count: 15, categoryImgUrl },
];

export const dateCategories = async () => {
  const colRef = collection(db, "categories");
  const snapshot = await getDocs(colRef);
  if (!snapshot.empty) {
    console.log(" Already seeded, skipping...");
    return;
  }
  for (const item of mockCategory) {
    await addDoc(colRef, item);
  }
  console.log(" Categories seeded!");
};
