import {
  collection,
  getDocs,
  deleteDoc,
  addDoc,
} from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type TestCourse } from "../store/types";

export const testCourseAPI = {
  fetchCourses: async (): Promise<TestCourse[]> => {
    const snapshot = await getDocs(collection(db, "TestCourses"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<TestCourse, "id">),
    }));
  },

  createTestCourse: async (testCourse: Omit<TestCourse, "id">) => {
    await addDoc(collection(db, "TestCourses"), testCourse);
  },

  removeLastCourses: async () => {
    const snapshot = await getDocs(collection(db, "TestCourses"));
    if (snapshot.size > 0) {
      const lastDoc = snapshot.docs[snapshot.size - 1];
      await deleteDoc(lastDoc.ref);
    }
  },
  restoreTestCourseCollection: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "TestCourses"));

    const deletions = snapshot.docs.map((docItem) => deleteDoc(docItem.ref));

    await Promise.all(deletions);
  },
};
