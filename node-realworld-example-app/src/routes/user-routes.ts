import { Router } from "express";
import { getUser } from "../controllers/user-controller";
import { createUserData } from "../controllers/user-controller";
import { loginUserData } from "../controllers/user-controller";
 
const router = Router();
 
router.get("/all",getUser);
router.post("/register",createUserData);
router.post("/login",loginUserData);
 
export default router;