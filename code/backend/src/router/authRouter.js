import { login, register } from "../controller/authController.js";
import { Router } from "express";

const router = Router();

router.post("/login", login);
router.post("/register", register);

export default router;
