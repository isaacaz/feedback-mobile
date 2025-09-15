import {
  type UndefinedInitialDataOptions,
  useQuery,
} from "@tanstack/react-query";

import type { User } from "../data/schema";
import userService from "../services/user-service";

type Config = Omit<UndefinedInitialDataOptions<User>, "queryKey" | "queryFn">;

export const useUser = (id: string, config?: Config) =>
  useQuery({
    queryKey: ["users", id],
    queryFn: () => userService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });
