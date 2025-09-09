import { z } from "zod";

import { departmentSchema } from "@/modules/departments/data/schema";
import { userSchema } from "@/modules/users/data/schema";

export const deviceSchema = z.object({
  id: z.string(),
  idDepartment: z.string(),
  idUser: z.string(),
  name: z.string(),
  deviceId: z.string(),
  deviceName: z.string(),
  date: z.date(),
  status: z.enum(["Pendiente", "Activo", "Inactivo", "Eliminado"]),
  department: departmentSchema.optional(),
  user: userSchema.optional(),

  isOnline: z.boolean().optional(),
  lastActivity: z.date().optional(),
});

export type Device = z.infer<typeof deviceSchema>;
export type DeviceWithoutId = Omit<Device, "id">;
