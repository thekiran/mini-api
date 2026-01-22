import { Request, Response } from "express";

export const healthCheck = (req: Request, res: Response) => {
  res.json({ message: "Welcome to the API", success: true, data: { status: "ok" } });
  res.status(200);
  res.end();    
};
