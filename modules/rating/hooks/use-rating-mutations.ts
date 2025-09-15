import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useDeviceStore } from "~/store/use-device-store";
import { RatingWithoutId } from "../data/schema";
import ratingService from "../services/rating-service";

export const useRatingCreate = () => {
  const client = useQueryClient();

  const { device } = useDeviceStore();

  const ratingCreateMutation = useMutation({
    mutationFn: (
      data: Omit<
        RatingWithoutId,
        "date" | "idDevice" | "idUser" | "level" | "device"
      >
    ) => {
      const newData: RatingWithoutId = {
        ...data,
        date: new Date(),
        idDevice: device.id,
        idUser: device.idUser,
      };

      return ratingService.create(newData);
    },
    onSuccess: () => {
      client.invalidateQueries({
        queryKey: ["ratings"],
      });
    },
    onError: (error: any) => {
      return error;
    },
  });

  return ratingCreateMutation;
};
