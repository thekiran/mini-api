import { Request, Response } from "express";

import { getUserService } from "../services/user.service";

export const getUser = (req: Request, res: Response) => {
  const id = req.params.id;
  console.log(id);
  const data = getUserService(id);
  return res.status(200).json({
    message: `Welcome to the API ${id}`,
    success: true,
    data,
  });
}
