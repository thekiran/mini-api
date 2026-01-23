import { getHealth } from "../repositories/health.repository";

export const getHealthService = (id: string | string[]) => {
   const data = getHealth(id as string);
   return data;
}