import { Request, Response } from "express";

import { getUserService } from "../services/user.service";

export const User = (req: Request, res: Response) => {
   const data = getUserService();
   return res.status(200).json({
    massage: "User",
    success: true,
    data,
   })
}