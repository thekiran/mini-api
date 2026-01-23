import { Router } from "express";
import { User } from "../controllers/user.controller";
import { healthCheck } from "../controllers/health.controller";

export const router = Router();

router.get("/health", healthCheck);//
router.get("/user", User);//{}


