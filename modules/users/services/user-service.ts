import { collection, doc, getDoc, getDocs } from "firebase/firestore";

import { FirebaseDB } from "@/firebase/config";
import { User } from "../data/schema";

const FIREBASE_KEY = "Users";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const snapshot = await getDocs(dataRef);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data() as User;

      return {
        ...data,
        id: doc.id,
      } as User;
    });

    return data;
  } catch (error: any) {
    throw error;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) {
    throw new Error("User not found");
  }

  const data = snapshot.data() as User;

  return {
    ...data,
    id: snapshot.id,
  } as User;
};

export default {
  getAll,
  getById,
};
