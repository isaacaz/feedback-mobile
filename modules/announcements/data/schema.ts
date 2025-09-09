import z from "zod";

import { resourceSchema } from "@/modules/resources/data/schema";

export const announcementSchema = z.object({
  id: z.string(),
  title: z.string(),
  idResource: z.string(),
  resource: resourceSchema.optional(),
});

export type Announcement = z.infer<typeof announcementSchema>;
export type AnnouncementWithoutId = Omit<Announcement, "id">;
