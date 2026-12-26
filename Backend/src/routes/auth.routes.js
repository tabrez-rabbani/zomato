import { Router } from "express";
import {
    loginFoodPartner,
    loginUser,
    logOut,
    logoutFoodPartner,
    registerFoodPartner,
    registerUser
} from "../controllers/auth.controller.js";

const authRouter = Router();

// user auth APIs
authRouter.post("/user/register", registerUser);
authRouter.post("/user/login", loginUser);
authRouter.get("/user/logout", logOut);

// Food Partner auth APIs
authRouter.post("/food-partner/register", registerFoodPartner);
authRouter.post("/food-partner/login", loginFoodPartner);
authRouter.get("/food-partner/logout", logoutFoodPartner);

export default authRouter;