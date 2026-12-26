import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import foodPartnerModel from "../models/foodpartner.model.js";
import userModel from "../models/user.model.js";

export const authFoodPartner = async (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access"
        })
    }

    try {

        const decoded = jwt.verify(token, config.JWT_SECRET)

        const foodPartner = await foodPartnerModel.findById(decoded.id);
        if (!foodPartner) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            })
        }

        req.foodPartner = foodPartner;
        next();

    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Unauthorized access"
        })
    }
}
export const authUser = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access"
        })
    }

    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            })
        }
        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized access"
        })
    }
}