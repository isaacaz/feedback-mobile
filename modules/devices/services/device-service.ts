import {
  addDoc,
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  QueryConstraint,
  updateDoc,
  where,
} from "firebase/firestore";

import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { Device, DeviceWithoutId } from "../data/schema";
import { FirebaseDB } from "@/firebase/config";
import { useDeviceStore } from "@/store/use-device-store";
import { sanitizeData } from "@/lib/sanitize-data";

const FIREBASE_KEY = "Devices";

const getAll = async (params?: FirebaseParamsQuery<Device>) => {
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
      const data = doc.data() as Device;

      return {
        ...data,
        id: doc.id,
      } as Device;
    });

    return data;
  } catch (e: any) {
    throw e;
  }
};

const getById = async (id: string) => {
  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);
  const snapshot = await getDoc(dataRef);

  if (!snapshot.exists()) throw new Error("Device not found");

  const data = snapshot.data() as Device;

  if (data.status === "Eliminado") throw new Error("Device not found");

  return {
    ...data,
    id: snapshot.id,
  } as Device;
};

const getByIdRealtime = (
  id: string,
  callback: (data: Device | null) => void,
  onError?: (error: any) => void
) => {
  if (!id) return null;

  const dataRef = doc(FirebaseDB, FIREBASE_KEY, id);

  return onSnapshot(
    dataRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as Device;
        callback({ ...data, id: snapshot.id } as Device);
      } else {
        callback(null);
        useDeviceStore.getState().clearDevice();
      }
    },
    (error) => {
      console.error("Error getting real-time document:", error);
      onError?.(error);
    }
  );
};

const create = async (data: DeviceWithoutId) => {
  try {
    const document = await addDoc(
      collection(FirebaseDB, FIREBASE_KEY),
      sanitizeData(data)
    );
    return document.id;
  } catch (e: any) {
    throw e;
  }
};

const update = async (data: Partial<Device>) => {
  if (!data.id) return;

  try {
    await updateDoc(doc(FirebaseDB, FIREBASE_KEY, data.id), data);
    return data.id;
  } catch (e: any) {
    throw e;
  }
};

export default {
  getAll,
  getById,
  getByIdRealtime,
  create,
  update,
};
