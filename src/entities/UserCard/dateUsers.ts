import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "@/firebaseDb";
import { avatarUser } from "@/assets";

export const mockUserInstructors = [
    { id: "1", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: "2", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: "3", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: "4", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: "5", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
    { id: "6", name: "Ronald Richards", userImgUrl: avatarUser, profession: "UI/UX Designer" },
];
export const dateUsers = async () => {
  const colRef = collection(db, "users");

  const snapshot = await getDocs(colRef);

  if (!snapshot.empty) {
    console.log(" Already seeded, skipping...");
    return;
  }

  for (const item of mockUserInstructors) {
    await addDoc(colRef, item);
  }

  console.log(" Users seeded!");
};