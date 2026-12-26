import foodModel from "../models/food.model.js";
import likesModel from "../models/likes.model.js";
import saveModel from "../models/save.model.js";
import commentModel from "../models/comment.model.js";
import shareModel from "../models/share.model.js";
import { uploadFile } from "../services/storage.service.js";

export const createFood = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Video file is required"
            });
        }

        const result = await uploadFile({
            buffer: req.file.buffer,
            fileName: req.file.originalname
        });

        const food = await foodModel.create({
            name,
            description,
            video: result.url,
            foodPartner: req.foodPartner._id
        });

        res.status(201).json({
            success: true,
            message: "Food created successfully",
            food
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to create food"
        });
    }
};

export const getFoodItems = async (req, res) => {
    const foodItems = await foodModel.find({}).populate("foodPartner", "name");

    res.status(200).json({
        success: true,
        message: "Food items fetched successfully",
        foodItems
    })
};

export const likeFood = async (req, res) => {

    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLike = await likesModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLike) {
        await likesModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({
            success: false,
            message: "Food unliked successfully"
        })
    }

    const like = await likesModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(200).json({
        success: true,
        message: "Food liked successfully",
        like
    })

}

export const saveFood = async (req, res) => {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadySave = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadySave) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { saveCount: -1 }
        })

        return res.status(200).json({
            success: false,
            message: "Food unsaved successfully"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { saveCount: 1 }
    })

    res.status(200).json({
        success: true,
        message: "Food saved successfully",
        save
    })
}

export const getSaveFood = async (req, res) => {
    
    const user = req.user;

    const savedFood = await saveModel.find({ user: user._id }).populate("food");

    if (!savedFood || savedFood.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No saved foods found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Saved foods retrieved successfully",
        savedFood
    });
}

export const getComments = async (req, res) => {
    try {
        const { foodId } = req.params;
        const comments = await commentModel
            .find({ food: foodId })
            .populate("user", "fullName")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            message: "Comments retrieved successfully",
            comments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to retrieve comments"
        });
    }
};

export const createComment = async (req, res) => {
    try {
        const { foodId, text } = req.body;

        if (!foodId || !text?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Food id and comment text are required"
            });
        }

        const food = await foodModel.findById(foodId);
        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        const comment = await commentModel.create({
            user: req.user._id,
            food: foodId,
            text: text.trim()
        });

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { commentCount: 1 }
        });

        await comment.populate("user", "fullName");

        res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comment
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to add comment"
        });
    }
};

export const shareFood = async (req, res) => {
    try {
        const { foodId } = req.body;

        if (!foodId) {
            return res.status(400).json({
                success: false,
                message: "Food id is required"
            });
        }

        const food = await foodModel.findByIdAndUpdate(
            foodId,
            { $inc: { shareCount: 1 } },
            { new: true }
        );

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        await shareModel.create({
            user: req.user._id,
            food: foodId
        });

        res.status(200).json({
            success: true,
            message: "Food shared successfully",
            shareCount: food.shareCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to share food"
        });
    }
};