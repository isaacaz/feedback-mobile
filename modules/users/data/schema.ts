import { z } from "zod";

export const userSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  email: z.string(),
  position: z.string().optional(),
  idRol: z.string(),
  provider: z.enum(["google.com", "microsoft.com"]).optional(),
  idDepartment: z.string(),
});

export type User = z.infer<typeof userSchema>;
export type UserWithoutId = Omit<User, "id">;
