import { type StateCreator, create } from "zustand";
import { persist } from "zustand/middleware";

import mmkvMiddleware from "../lib/storage/mmkv-middleware";

type Store = {
  waitingTimeAfterVoting: number;
  waitingTimeForInactivity: number;
  images: string[];
};

type Actions = {
  setWaitingTimeAfterVoting: (ms: number) => void;
  setWaitingTimeForInactivity: (ms: number) => void;
  setImages: (images: string[]) => void;
  removeImage: (index: number) => void;
  addImage: (image: string) => void;
  resetStore: () => void;
};

type AppConfigStore = Store & Actions;

const initialState: Store = {
  waitingTimeAfterVoting: 10000,
  waitingTimeForInactivity: 20000,
  images: [],
};

const storeData: StateCreator<AppConfigStore> = (set) => ({
  ...initialState,
  setWaitingTimeAfterVoting: (ms) =>
    set(() => ({ waitingTimeAfterVoting: ms })),
  setWaitingTimeForInactivity: (ms) =>
    set(() => ({ waitingTimeForInactivity: ms })),
  setImages: (images) => set(() => ({ images })),
  removeImage: (index) =>
    set((state) => ({
      images: state.images.filter((_, i) => i !== index),
    })),
  addImage: (image) => set((state) => ({ images: [...state.images, image] })),
  resetStore: () => set(initialState),
});

export const useAppConfigStore = create<AppConfigStore>()(
  persist(storeData, {
    name: "app-config-store",
    storage: mmkvMiddleware,
  })
);
