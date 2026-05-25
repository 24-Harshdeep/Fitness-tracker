const mongoose = require("mongoose");

const challengeSchema = new mongoose.Schema({

    challengeName: {
        type: String,
        required: true
    },

    activityType: {
        type: String,
        required: true
    },

    goal: {
        type: Number,
        required: true
    },

    progress: {
        type: Number,
        default: 0
    },

    caloriesBurned: {
        type: Number,
        default: 0
    },

    duration: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["Active", "Completed"],
        default: "Active"
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Challenge", challengeSchema);
