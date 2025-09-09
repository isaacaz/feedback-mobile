import { useQuery } from "@tanstack/react-query";

import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { Announcement } from "../data/schema";
import { ConfigQuery } from "@/modules/shared/types/config-query";
import announcementService from "../services/announcement-service";

export const useAnnouncements = (
  params?: FirebaseParamsQuery<Announcement>,
  config?: ConfigQuery<Announcement[]>
) =>
  useQuery({
    queryKey: ["announcements"],
    queryFn: () => announcementService.getAll(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

export const useAnnouncement = (
  id: string,
  config?: ConfigQuery<Announcement>
) =>
  useQuery({
    queryKey: ["announcements", id],
    queryFn: () => announcementService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });
