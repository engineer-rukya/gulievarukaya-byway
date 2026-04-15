import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type User } from "../store/types";

export const userAPI = {
  fetchUsers: async (): Promise<User[]> => {
    const snapshot = await getDocs(collection(db, "users"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<User, "id">),
    }));
  },
};
