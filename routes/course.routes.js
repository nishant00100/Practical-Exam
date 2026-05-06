const express = require('express');
const  { handleCourseCreation, handleAllCourses, handleCourseFetching, handleCourseUpdating, handleCourseDeletion } = require("../controllers/course.controller");

const router = express.Router();

router.get("/", handleAllCourses);

router.post("/", handleCourseCreation);
router.get("/:id", handleCourseFetching);
router.put("/:id", handleCourseUpdating);
router.delete("/:id", handleCourseDeletion);


module.exports = router;
