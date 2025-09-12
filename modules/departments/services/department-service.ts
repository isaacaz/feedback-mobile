import {
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  QueryConstraint,
  where,
} from "firebase/firestore";
import { FirebaseDB } from "@/firebase/config";

import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { Department } from "../data/schema";

const FIREBASE_KEY = "Departments";

const getAll = async (params?: FirebaseParamsQuery<Department>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: QueryConstraint[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        if (filter.field === "id") {
          queryFilters.push(where(documentId(), filter.operator, filter.value));
        } else
          queryFilters.push(where(filter.field, filter.operator, filter.value));
      });
    }

    if (params?.orderBy) {
      params.orderBy.forEach((order) => {
        queryFilters.push(orderBy(order.field, order.direction));
      });
    }

    if (params?.limit) {
      queryFilters.push(limit(params.limit));
    }

    const finalQuery = query(dataRef, ...queryFilters);

    const snapshot = await getDocs(finalQuery);

    const data = snapshot.docs.map((doc) => {
      const data = doc.data() as Department;

      return {
        ...data,
        id: doc.id,
      } as Department;
    });

    return data;
  } catch (e: any) {
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("User not found");

  const data = snapshot.data() as Department;

  return {
    ...data,
    id: snapshot.id,
  } as Department;
};

export default {
  getAll,
  getById,
};
