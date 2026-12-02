import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../../firebaseDb";
import { Firestore } from "firebase/firestore";

export const dbInstance: Firestore = db;

export const seedDatabase = async (
  collectionName: string,
  data: unknown[],
  logName: string,
): Promise<void> => {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);

  if (!snapshot.empty) {
    console.log(`${logName} Already seeded, skipping...`);
    return;
  }

  for (const item of data) {
    await addDoc(colRef, item as Record<string, unknown>);
  }

  console.log(`${logName} seeded!`);
};
