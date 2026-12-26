import { Router } from "express";
import { getFoodPartnerById } from "../controllers/food-partner.controller.js";

const foodPartnerRouter = Router();

/** /api/food-partner/:id */
foodPartnerRouter.get("/:id", getFoodPartnerById);

export default foodPartnerRouter;