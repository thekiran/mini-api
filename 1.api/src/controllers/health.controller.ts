import { Request, Response } from "express";

import { getHealthService } from "../services/health.service";

export const healthCheck = (req: Request, res: Response) => {
  const id = req.params.id;
  const data = getHealthService(id);
  return res.status(200).json({
    message: `Welcome to the API ${id}`,
    success: true,
    data,
  });
};
