import { OrderByDirection, WhereFilterOp } from "firebase/firestore";

export type FirebaseParamsQuery<T = string> = {
  where?: {
    field: T extends string ? string : keyof T;
    operator: WhereFilterOp;
    value: T extends string ? string : T[keyof T];
  }[];
  joins?: {
    field: string;
  }[];
  limit?: number;
  orderBy?: {
    field: T extends string ? string : keyof T;
    direction: OrderByDirection;
  }[];
};
