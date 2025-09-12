import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@backpackapp-io/react-native-toast";

import { useRegistrationDeviceStore } from "@/store/use-registration-device-store";

import * as ExpoApplication from "expo-application";
import * as ExpoDevice from "expo-device";
import { Device, DeviceWithoutId } from "../data/schema";
import deviceService from "../services/device-service";

export const useDeviceCreate = () => {
  const client = useQueryClient();
  const { name, department } = useRegistrationDeviceStore();

  const deviceCreateMutation = useMutation({
    mutationFn: async () => {
      const deviceId = ExpoApplication.getAndroidId();
      const deviceName = ExpoDevice.deviceName ?? "Unknown";

      if (!department?.id) throw new Error("Department not found");

      const data: DeviceWithoutId = {
        name,
        idDepartment: department?.id,
        deviceId,
        deviceName,
        date: new Date(),
        idUser: "",
        status: "Pendiente",
      };

      const existsDevice = await deviceService.getAll({
        where: [
          {
            field: "name",
            operator: "==",
            value: name,
          },
          {
            field: "idDepartment",
            operator: "==",
            value: data.idDepartment,
          },
          {
            field: "status",
            operator: "==",
            value: "Activo",
          },
        ],
      });

      if (existsDevice.length > 0) {
        toast.error(
          "Ya existe un dispositivo con este nombre en este departamento"
        );
        throw new Error(
          "Ya existe un dispositivo con este nombre en este departamento"
        );
      }

      return toast.promise(deviceService.create(data), {
        loading: "Creando dispositivo...",
        error: "Error",
        success: "Departamento creada exitosamente",
      });
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return deviceCreateMutation;
};

export const useDeviceUpdate = () => {
  const client = useQueryClient();

  const deviceUpdateMutation = useMutation({
    mutationFn: (data: Device) =>
      toast.promise(deviceService.update(data), {
        loading: "Actualizando dispositivo...",
        error: "Error",
        success: "Departamento actualizado exitosamente",
      }),
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["devices"],
      });
    },
    onError: (error: any) => {
      console.log(error);
      return error;
    },
  });

  return deviceUpdateMutation;
};
