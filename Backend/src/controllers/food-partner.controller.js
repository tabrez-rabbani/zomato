import mongoose from "mongoose";
import foodPartnerModel from "../models/foodpartner.model.js";
import foodModel from "../models/food.model.js";


export const getFoodPartnerById = async (req, res) => {

    const foodPartnerId = req.params.id;

    if(!mongoose.isValidObjectId(foodPartnerId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid food partner id"
        })
    }

    const foodPartner = await foodPartnerModel.findById(foodPartnerId);

    if (!foodPartner) {
        return res.status(404).json({
            success: false,
            message: "Food partner not found"
        })
    }

    const foodItems = await foodModel.find({ foodPartner: foodPartnerId });

    res.status(200).json({
        success: true,
        message: "Food partner retrieved successfully",
        foodPartner,
        foodItems
    })
}