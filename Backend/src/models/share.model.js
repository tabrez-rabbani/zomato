import mongoose from "mongoose";

const shareSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "food",
        required: true
    }
}, {
    timestamps: true
})

const shareModel = mongoose.model("share", shareSchema);

export default shareModel;
