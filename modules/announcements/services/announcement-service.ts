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

import { FirebaseParamsQuery } from "~/modules/shared/types/firebase-params-query";
import { Announcement } from "../data/schema";
import { FirebaseDB } from "~/firebase/config";
import resourceService from "~/modules/resources/services/resource-service";

const FIREBASE_KEY = "Announcements";

const getAll = async (params?: FirebaseParamsQuery<Announcement>) => {
  try {
    const dataRef = collection(FirebaseDB, FIREBASE_KEY);
    const queryFilters: QueryConstraint[] = [];

    if (params?.where) {
      params.where.forEach((filter) => {
        if (filter.field === "id") {
          queryFilters.push(where(documentId(), filter.operator, filter.value));
        } else {
          queryFilters.push(where(filter.field, filter.operator, filter.value));
        }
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
    const data = await Promise.all(
      snapshot.docs.map(async (doc) => {
        const data = doc.data() as Announcement;
        const resource = await resourceService.getById(data.idResource);

        return {
          ...data,
          id: doc.id,
          resource,
        } as Announcement;
      })
    );

    return data;
  } catch (error) {
    throw error;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("Device not found");

  const data = snapshot.data() as Announcement;

  const resource = await resourceService.getById(data.idResource);

  return {
    ...data,
    id: snapshot.id,
    resource,
  } as Announcement;
};

export default {
  getAll,
  getById,
};
