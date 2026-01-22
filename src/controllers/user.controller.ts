import { Request, Response } from "express";

export const User = (req: Request, res: Response) => {
  res.json({ message: "User", success: true, data: { status: "ok" } });
  res.status(200);
  res.end();    
}