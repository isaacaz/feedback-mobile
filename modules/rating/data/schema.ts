import z from "zod";

import { deviceSchema } from "~/modules/devices/data/schema";
import { levelSchema } from "~/modules/levels/data/schema";

export const ratingSchema = z.object({
  id: z.string(),
  idLevel: z.string(),
  idDevice: z.string(),
  idUser: z.string(),
  idDepartment: z.string(),
  date: z.date(),
  comments: z.string().optional().nullable(),
  level: levelSchema.optional(),
  device: deviceSchema.optional(),
  userName: z.string(),
  departmentName: z.string(),
  levelName: z.string(),
  scale: z.number(),
});

export type Rating = z.infer<typeof ratingSchema>;
export type RatingWithoutId = Omit<Rating, "id">;
