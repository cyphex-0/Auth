import express, { Router }  from "express";
import { userSignUp, userLogIn } from "../controllers/userController";

const router : Router = express.Router();

router.post("/signup", userSignUp)
router.post("/login", userLogIn);


export default router;
