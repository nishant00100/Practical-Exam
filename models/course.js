const mongoose = require("mongoose");
const { time } = require("node:console");

const courseSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true,
    },
    trainer: {
        type: String,
        required: true,
    },
    duration: {
        type: Number,
        required: true,
    },
    fees: {
        type: Number,
        required: true,
    },

}, {timestamps: true });

const Courses = mongoose.model("Course", courseSchema);

module.exports = Courses;