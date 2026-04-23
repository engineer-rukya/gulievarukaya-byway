import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../firebaseDb";

export const seedDatabase = async (
  collectionName: string,
  data: any[],
  logName: string,
): Promise<void> => {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);
  if (!snapshot.empty) {
    console.log(` ${logName} Already seeded, skipping...`);
    return;
  }
  for (const item of data) {
    await addDoc(colRef, item);
  }
  console.log(` ${logName} seeded!`);
};
