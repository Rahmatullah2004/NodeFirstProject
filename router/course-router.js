const express = require("express");
const router = express.Router();
const courseController = require("../controllers/course-controller");
const auth = require("../middleware/auth");

router.get("/", courseController.getCourses);
router.get("/:id", courseController.getCourse);
// router.use(auth);
router.post("/", courseController.insertCourse);
router.put("/:id", courseController.updateCourse);
router.delete("/:id", courseController.deleteCourse);

module.exports = router;
