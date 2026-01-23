import { Router } from "express";
import { getUser } from "../controllers/user.controller";
import { healthCheck } from "../controllers/health.controller";

export const router = Router();

router.get("/health", healthCheck);//
router.get("/users", getUser);//{}


router.get("/users/:id", getUser);
//{id : "1234"}
//