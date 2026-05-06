const Courses = require("../models/course");

async function handleAllCourses(req, res) {
    const courses = await Courses.find();
    if(courses.length === 0) {
        return res.status(404).json({ message: "No courses found" });
    }
    return res.status(200).json(courses);
}

async function handleCourseCreation(req, res) {
    const { courseName, trainer, duration, fees } = req.body;

    if (!courseName || !trainer || !duration || !fees) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const course = await Courses.create({ courseName, trainer, duration, fees });

    res.status(201).json(course);

}

async function handleCourseFetching(req, res) {
    try {
        const course = await Courses.findById(req.params.id);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function handleCourseUpdating(req, res) {
    try {
        const course = await Courses.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function handleCourseDeletion(req, res) {
    try {
        const course = await Courses.findByIdAndDelete(req.params.id);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.json({ message: "Course deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    handleAllCourses,
    handleCourseCreation,
    handleCourseFetching,
    handleCourseUpdating,
    handleCourseDeletion,
}