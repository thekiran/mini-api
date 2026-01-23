import { getHealth } from "../repositories/health.repository";

export const getHealthService = () => {
   const data = getHealth();
   return data;
}