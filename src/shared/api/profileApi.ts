import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebaseDb";

export type PublicUser = {
  name?: string;
  profession?: string;
  description?: string;
  language?: string;
  links?: string;
};

export async function updateUserProfile(
  userId: string,
  patch: Partial<PublicUser>,
) {
  const ref = doc(db, "users", userId);
  await updateDoc(ref, patch);
  return patch;
}
