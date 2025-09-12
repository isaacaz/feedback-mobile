import { addDoc, collection } from "firebase/firestore";

import { RatingWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";

const FIREBASE_KEY = "Ratings";

const create = async (data: RatingWithoutId) => {
  try {
    const doc = await addDoc(collection(FirebaseDB, FIREBASE_KEY), data);
    return doc.id;
  } catch (e) {
    throw e;
  }
};

export default { create };
