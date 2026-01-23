import { Request, Response } from "express";

import { getUserService } from "../services/user.service";

export const getUser = (req: Request, res: Response) => {
   const data = getUserService();
   return res.status(200).json({
    message: "User",
    success: true,
    data,
   })
}
