import {
  UndefinedInitialDataOptions,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { useEffect } from "react";

import deviceService from "../services/device-service";
import { Device } from "../data/schema";
import { useDeviceStore } from "@/store/use-device-store";

export const useDevices = () =>
  useQuery({
    queryKey: ["devices"],
    queryFn: () => deviceService.getAll(),
    staleTime: 1000 * 60 * 60,
  });

type Config = Omit<UndefinedInitialDataOptions<Device>, "queryKey" | "queryFn">;

export const useDevice = (id: string, config?: Config) =>
  useQuery({
    queryKey: ["devices", id],
    queryFn: () => deviceService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useDeviceRealtime = (id: string) => {
  const queryClient = useQueryClient();
  const { clearDevice } = useDeviceStore();

  useEffect(() => {
    const unsubscribe = deviceService.getByIdRealtime(
      id,
      (data) => {
        queryClient.setQueryData(["devices", id], data);
      },
      (err) => {
        clearDevice();
        queryClient.setQueryData(["devices", id], null);
        unsubscribe?.();
      }
    );

    return () => unsubscribe?.();
  }, [id]);

  return;
};
