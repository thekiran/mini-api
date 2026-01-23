import { Request, Response } from "express";

import { getHealthService } from "../services/health.service";

export const healthCheck = (req: Request, res: Response) => {
  const data = getHealthService();
  return res.status(200).json({
    message: "Welcome to the API",
    success: true,
    data,
  });
};
