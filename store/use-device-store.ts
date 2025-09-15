import { create, StateCreator } from "zustand";
import { persist } from "zustand/middleware";

import mmkvMiddleware from "../lib/storage/mmkv-middleware";
import { useRegistrationDeviceStore } from "./use-registration-device-store";
import { Department } from "../modules/departments/data/schema";
import { Device } from "../modules/devices/data/schema";
import { User } from "../modules/users/data/schema";

type Store = {
  device: Device;
};

type Actions = {
  setId: (id: string) => void;
  setDevice: (device: Device) => void;
  clearDevice: () => void;
  setUser: (user: User) => void;
  setDepartment: (department: Department) => void;
};

type DeviceStore = Store & Actions;

const initialState: Store = {
  device: {} as Device,
};

const storeData: StateCreator<DeviceStore> = (set) => ({
  ...initialState,
  setId: (id: string) => set((state) => ({ device: { ...state.device, id } })),
  setDevice: (device: Device) =>
    set((prev) => ({ device: { ...prev.device, ...device } })),
  clearDevice: () => {
    useRegistrationDeviceStore.getState().clearRegistrationDevice();
    return set({ device: {} as Device });
  },
  setUser: (user: User) =>
    set((state) => ({ device: { ...state.device, user } })),
  setDepartment: (department: Department) =>
    set((state) => ({ device: { ...state.device, department } })),
});

export const useDeviceStore = create<DeviceStore>()(
  persist(storeData, {
    name: "device-store",
    storage: mmkvMiddleware,
  })
);
