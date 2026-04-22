import {
  collection,
  getDocs,
  addDoc,
  doc,
  writeBatch,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseDb";
import { type User } from "../store/types";
import { faker } from "@faker-js/faker";

export const userAPI = {
  fetchUsers: async (): Promise<User[]> => {
    const snapshot = await getDocs(collection(db, "users"));

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<User, "id">),
    }));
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
    const mockUsers = [
      {
        name: faker.person.fullName(),
        profession: faker.person.jobTitle(),
        userImgUrl: faker.image.avatar(),
      },
      {
        name: faker.person.fullName(),
        profession: faker.person.jobTitle(),
        userImgUrl: faker.image.avatar(),
      },
    ];
    const batch = writeBatch(db);
    mockUsers.forEach((item) => {
      const docRef = doc(collection(db, "users"));
      batch.set(docRef, item);
    });
    await batch.commit();
  },
  createUser: async (): Promise<void> => {
    const user = {
      name: faker.person.fullName(),
      profession: faker.person.jobTitle(),
      userImgUrl: faker.image.avatar(),
    };

    await addDoc(collection(db, "users"), user);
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

    const docRef = doc(db, "users", randomDoc.id);

    await updateDoc(docRef, updatedUser);
  },
};
