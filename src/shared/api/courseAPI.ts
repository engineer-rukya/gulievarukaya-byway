import {
  collection,
  getDocs,
  addDoc,
  doc,
  writeBatch,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type Course } from "../store/types";
import { faker } from "@faker-js/faker";

export const courseAPI = {
  fetchCourse: async (): Promise<Course[]> => {
    const snapshot = await getDocs(collection(db, "courses"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Course, "id">),
    }));
  },
  removeCourse: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "courses"));
    const batch = writeBatch(db);
    snapshot.docs.forEach((d) => {
      batch.delete(d.ref);
    });
    await batch.commit();
  },
  restoreCourse: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "courses"));

    if (!snapshot.empty) {
      console.log("Already seeded, skipping...");
      return;
    }
    const mockCourses = [
      {
        title: faker.commerce.department(),
        discription: faker.lorem.sentence(),
        price: faker.number.int({ min: 1000, max: 10000 }),
        courseImgUrl: faker.image.url(),
      },
      {
        title: faker.commerce.department(),
        discription: faker.lorem.sentence(),
        price: faker.number.int({ min: 1000, max: 10000 }),
        courseImgUrl: faker.image.url(),
      },
    ];

    const batch = writeBatch(db);
    mockCourses.forEach((item) => {
      const docRef = doc(collection(db, "courses"));
      batch.set(docRef, item);
    });
    await batch.commit();
  },
  createCourse: async (): Promise<void> => {
    const course = {
      title: faker.commerce.department(),
      discription: faker.lorem.sentence(),
      price: faker.number.int({ min: 1000, max: 10000 }),
      courseImgUrl: faker.image.url(),
    };
    await addDoc(collection(db, "courses"), course);
  },

  editCourse: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "courses"));
    if (snapshot.empty) return;
    const randomDoc =
      snapshot.docs[Math.floor(Math.random() * snapshot.docs.length)];
    const updatedCourse: Course = {
      id: randomDoc.id,
      title: faker.commerce.department(),
      discription: faker.lorem.sentence(),
      price: faker.number.int({ min: 1000, max: 10000 }),
      courseImgUrl: faker.image.url(),
    };
    const docRef = doc(db, "courses", randomDoc.id);
    await updateDoc(docRef, {
      title: updatedCourse.title,
      discription: updatedCourse.discription,
      price: updatedCourse.price,
      courseImgUrl: updatedCourse.courseImgUrl,
    });
  },
};
