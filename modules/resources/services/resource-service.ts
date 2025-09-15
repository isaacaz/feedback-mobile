import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from "firebase/firestore";

import { FirebaseDB } from "~/firebase/config";

import { Resource, ResourceWithoutId } from "../data/schema";

const FIREBASE_KEY = "Resources";

const getAll = async () => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const querySnapshot = query(dataRef, where("state", "==", true));
    const snapshot = await getDocs(querySnapshot);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data();
      const id = doc.id;

      return {
        id,
        ...data,
      } as Resource;
    });

    return data;
  } catch (error) {
    throw new Error("Error al obtener los datos");
  }
};

const getById = async (id: string): Promise<Resource | null> => {
  const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists() || !docSnap.data().state) return null;

  const data = {
    ...docSnap.data(),
    id: docSnap.id,
  } as Resource;

  return data;
};

const create = async (data: ResourceWithoutId) => {
  try {
    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    throw new Error("Error al insertar");
  }
};

const remove = async (id: string) => {
  try {
    const docRef = doc(FirebaseDB, FIREBASE_KEY, id);
    await updateDoc(docRef, {
      state: false,
    });
  } catch (error: any) {
    throw new Error("No se pudo eliminar");
  }
};

export default {
  getAll,
  getById,
  create,
  remove,
};
