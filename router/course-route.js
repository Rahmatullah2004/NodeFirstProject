const express = require("express");
const router = express.Router();
const CourseController = require("../controllers/course-controller");
const auth = require("../middleware/auth");

router.get("/:id", auth, CourseController.getCourse);

module.exports = router;
