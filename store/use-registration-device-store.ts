import { create, StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { Department } from "../modules/departments/data/schema";
import { Device } from "../modules/devices/data/schema";

type Store = {
  idDeviceDocument: string;
  department: Department | null;
  name: string;
  completeRegistration: boolean;
  registeredDevices: Device[];
};

type Actions = {
  setDepartment: (deparment: Department) => void;
  setName: (name: string) => void;
  setIdDeviceDocument: (idDeviceDocument: string) => void;
  setCompleteRegistration: (completeRegistration: boolean) => void;
  clearRegistrationDevice: () => void;
  addNewDevice: (device: Device) => void;
};

type RegistrationDeviceStore = Store & Actions;

const initialState: Store = {
  department: null,
  name: "",
  idDeviceDocument: "",
  completeRegistration: false,
  registeredDevices: [],
};

const storeData: StateCreator<RegistrationDeviceStore> = (set) => ({
  ...initialState,
  setDepartment: (department: Department) => set({ department }),
  setName: (name: string) => set({ name }),
  setIdDeviceDocument: (idDeviceDocument: string) => set({ idDeviceDocument }),
  setCompleteRegistration: (completeRegistration: boolean) =>
    set({ completeRegistration }),
  clearRegistrationDevice: () =>
    set((state) => ({
      ...initialState,
      registeredDevices: state.registeredDevices,
    })),
  addNewDevice: (device: Device) =>
    set((state) => ({
      registeredDevices: [...state.registeredDevices, device],
    })),
});

export const useRegistrationDeviceStore = create<RegistrationDeviceStore>()(
  persist(storeData, {
    name: "registration-device-store",
    storage: createJSONStorage(() => AsyncStorage),
  })
);
