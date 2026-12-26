import userModel from "../models/user.model.js";
import foodPartnerModel from "../models/foodpartner.model.js";
import { config } from "../config/config.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    const { fullName, email, password } = req.body;

    const isUserExist = await userModel.findOne({ email });

    if (isUserExist) {
        return res.status(409).json({
            success: false,
            message: "This user is already exist with same email address"
        })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashPassword
    })

    const token = jwt.sign(
        { id: user._id },
        config.JWT_SECRET,
        { expiresIn: "1h" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 3600000 // 1 hour
    })

    res.status(201).json({
        success: true,
        message: "User register successfully",
        user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email
        }
    })
}

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign(
        { id: user._id },
        config.JWT_SECRET,
        { expiresIn: "1h" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 3600000 // 1 hour
    })

    res.status(200).json({
        success: true,
        message: "User logged in successfully",
        user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email
        }
    })
}

export const logOut = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict"
    })
    res.status(200).json({
        success: true,
        message: "User logged out successfully"
    })
}

export const registerFoodPartner = async (req, res) => {
    const { name, contactName, phone, address, email, password } = req.body;

    const isFoodPartnerExist = await foodPartnerModel.findOne({ email });

    if (isFoodPartnerExist) {
        return res.status(409).json({
            success: false,
            message: "This food partner is already exist with same email address"
        })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        name,
        contactName,
        phone,
        address,
        email,
        password: hashPassword
    })

    const token = jwt.sign(
        { id: foodPartner._id },
        config.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.status(201).json({
        success: true,
        message: "Food partner registered successfully",
        user: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
            contactName: foodPartner.contactName,
            phone: foodPartner.phone,
            address: foodPartner.address
        }
    })
}

export const loginFoodPartner = async (req, res) => {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({ email }).select("+password");

    if (!foodPartner) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const isPasswordMatched = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordMatched) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })
    }

    const token = jwt.sign(
        { id: foodPartner._id },
        config.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    })

    res.status(200).json({
        success: true,
        message: "Food partner logged in successfully",
        user: {
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email,
            contactName: foodPartner.contactName,
            phone: foodPartner.phone,
            address: foodPartner.address
        }
    })
}

export const logoutFoodPartner = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict"
    })
    res.status(200).json({
        success: true,
        message: "Food partner logged out successfully"
    })
}