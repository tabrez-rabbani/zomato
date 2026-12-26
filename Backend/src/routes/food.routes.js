import { Router } from "express";
import {
    createFood,
    createComment,
    getComments,
    getFoodItems,
    getSaveFood,
    likeFood,
    saveFood,
    shareFood
} from "../controllers/food.controller.js";

import { authFoodPartner, authUser } from "../middlewares/auth.middleware.js"
import multer from "multer";

const upload = multer({
    storage: multer.memoryStorage()
})

const foodRouter = Router();

foodRouter.post("/", authFoodPartner, upload.single("video"), createFood);
foodRouter.get("/", authUser, getFoodItems);

foodRouter.post("/like", authUser, likeFood);
foodRouter.post("/save", authUser, saveFood);
foodRouter.get("/save", authUser, getSaveFood);
foodRouter.post("/comment", authUser, createComment);
foodRouter.get("/comment/:foodId", authUser, getComments);
foodRouter.post("/share", authUser, shareFood);


export default foodRouter;