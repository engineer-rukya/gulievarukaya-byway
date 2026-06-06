import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/firebaseDb";

export const authAPI = {
  async register(email: string, password: string) {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    return res.user;
  },

  async login(email: string, password: string) {
    const res = await signInWithEmailAndPassword(auth, email, password);
    return res.user;
  },

  async logout() {
    await signOut(auth);
  },

  async getUserData(uid: string) {
    const ref = doc(db, "users", uid);
    const snapshot = await getDoc(ref);
    return snapshot.data();
  },

  createUserDoc: async (uid: string) => {
    await setDoc(doc(db, "users", uid), {
      uid,
      name: "",
      profession: "",
      userImgUrl: "",
    });
  },

  subscribeAuth(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  },
};
