import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type Course } from "../store/types";

export const courseAPI = {
  fetchCourses: async (): Promise<Course[]> => {
    const snapshot = await getDocs(collection(db, "courses"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Course, "id">),
    }));
  },
};
