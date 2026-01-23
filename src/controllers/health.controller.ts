import { Request, Response } from "express";

import { getHealth } from "../repositories/health.repository";
import { getHealthService } from "../services/health.service";

export const healthCheck = (req: Request, res: Response) => {
  const data = getHealthService
  return res.status(200).json({
    massage: "hello world"
  })
};
