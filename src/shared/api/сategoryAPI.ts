import {
  collection,
  getDocs,
  addDoc,
  doc,
  writeBatch,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type Category } from "../store/types";
import { faker } from "@faker-js/faker";

export const categoryAPI = {
  fetchCategories: async (): Promise<Category[]> => {
    const snapshot = await getDocs(collection(db, "categories"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Category, "id">),
    }));
  },
  removeCategories: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "categories"));
    const batch = writeBatch(db);
    snapshot.docs.forEach((d) => {
      batch.delete(d.ref);
    });
    await batch.commit();
  },
  restoreCategories: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "categories"));

    if (!snapshot.empty) {
      console.log("Already seeded, skipping...");
      return;
    }
    const mockCategory = [
      {
        title: faker.commerce.department(),
        count: faker.number.int({ min: 1, max: 20 }),
        categoryImgUrl: faker.image.url(),
      },
      {
        title: faker.commerce.department(),
        count: faker.number.int({ min: 1, max: 20 }),
        categoryImgUrl: faker.image.url(),
      },
      ,
      {
        title: faker.commerce.department(),
        count: faker.number.int({ min: 1, max: 20 }),
        categoryImgUrl: faker.image.url(),
      },
      ,
      {
        title: faker.commerce.department(),
        count: faker.number.int({ min: 1, max: 20 }),
        categoryImgUrl: faker.image.url(),
      },
      ,
      {
        title: faker.commerce.department(),
        count: faker.number.int({ min: 1, max: 20 }),
        categoryImgUrl: faker.image.url(),
      },
      ,
    ];
    const batch = writeBatch(db);
    mockCategory.forEach((item) => {
      const docRef = doc(collection(db, "categories"));
      batch.set(docRef, item);
    });
    await batch.commit();
  },
  createCategory: async (): Promise<void> => {
    const category = {
      title: faker.commerce.department(),
      count: faker.number.int({ min: 1, max: 20 }),
      categoryImgUrl: faker.image.url(),
    };
    await addDoc(collection(db, "categories"), category);
  },

  editCategory: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "categories"));
    if (snapshot.empty) return;
    const randomDoc =
      snapshot.docs[Math.floor(Math.random() * snapshot.docs.length)];
    const updatedCategory: Category = {
      id: randomDoc.id,
      title: faker.commerce.department(),
      count: faker.number.int({ min: 1, max: 20 }),
      categoryImgUrl: faker.image.url(),
    };
    const docRef = doc(db, "categories", randomDoc.id);
    await updateDoc(docRef, {
      title: updatedCategory.title,
      count: updatedCategory.count,
      categoryImgUrl: updatedCategory.categoryImgUrl,
    });
  },
};
