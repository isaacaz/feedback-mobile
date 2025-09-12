import { UndefinedInitialDataOptions, useQuery } from "@tanstack/react-query";

import { FirebaseParamsQuery } from "@/modules/shared/types/firebase-params-query";
import { Department } from "../data/schema";
import { ConfigQuery } from "@/modules/shared/types/config-query";
import departmentService from "../services/department-service";

export const useDepartments = (
  params?: FirebaseParamsQuery<Department>,
  config?: ConfigQuery<Department[]>
) =>
  useQuery({
    queryKey: ["departments", params],
    queryFn: () => departmentService.getAll(params),
    staleTime: 1000 * 60 * 60,
    ...config,
  });

type Config = Omit<
  UndefinedInitialDataOptions<Department>,
  "queryKey" | "queryFn"
>;

export const useDepartment = (id: string, config?: Config) =>
  useQuery({
    queryKey: ["departments", id],
    queryFn: () => departmentService.getById(id),
    staleTime: 1000 * 60 * 60,
    ...config,
  });
