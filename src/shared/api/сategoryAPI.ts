import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type Category } from "../store/types";

export const categoryAPI = {
  fetchCategories: async (): Promise<Category[]> => {
    const snapshot = await getDocs(collection(db, "categories"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<Category, "id">),
    }));
  },
};
