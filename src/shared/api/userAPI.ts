import {
  collection,
  getDocs,
  doc,
  writeBatch,
  updateDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type User } from "../store/types";
import { faker } from "@faker-js/faker";

export const userAPI = {
  fetchUsers: async (): Promise<User[]> => {
    const snapshot = await getDocs(collection(db, "users"));

    return snapshot.docs.map((doc) => {
      const data = doc.data() as Omit<User, "uid">;
      return {
        uid: doc.id,
        ...data,
      };
    });
  },

  removeUser: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "users"));
    const batch = writeBatch(db);
    snapshot.docs.forEach((d) => {
      batch.delete(d.ref);
    });
    await batch.commit();
  },
  restoreUser: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "users"));

    if (!snapshot.empty) {
      console.log("Already seeded, skipping...");
      return;
    }
    const mockUsers: User[] = [
      {
        uid: "user1",
        name: faker.person.fullName(),
        profession: faker.person.jobTitle(),
        userImgUrl: faker.image.avatar(),
      },
    ];
    const batch = writeBatch(db);

    mockUsers.forEach((user) => {
      const ref = doc(db, "users", user.uid);
      batch.set(ref, user);
    });

    await batch.commit();
  },

  createUser: async (uid: string): Promise<void> => {
    const user: User = {
      uid,
      name: faker.person.fullName(),
      profession: faker.person.jobTitle(),
      userImgUrl: faker.image.avatar(),
    };

    await setDoc(doc(db, "users", uid), user);
  },

  editUser: async (): Promise<void> => {
    const snapshot = await getDocs(collection(db, "users"));
    if (snapshot.empty) return;

    const randomDoc =
      snapshot.docs[Math.floor(Math.random() * snapshot.docs.length)];

    const updatedUser = {
      name: faker.person.fullName(),
      profession: faker.person.jobTitle(),
      userImgUrl: faker.image.avatar(),
    };

    await updateDoc(doc(db, "users", randomDoc.id), updatedUser);
  },
  updateUser: async (uid: string, data: Partial<User>) => {
    await updateDoc(doc(db, "users", uid), data);
  },
};
