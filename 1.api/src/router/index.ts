import { Router } from "express";
import { healthCheck } from "../controllers/health.controller";
import { listUsers } from "../controllers/user.controller";

export const router = Router();

router.get("/health", healthCheck);//
router.get("/users", listUsers);//{}
router.get("/users/:id", listUsers);
//{id : "1234"}
//