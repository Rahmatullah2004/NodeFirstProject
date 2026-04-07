const CourseModel = require("../models/course-model");

const getCourse = (req, res) => {
  CourseModel.getCourse(parseInt(req.params.id)).then((result) => {
    if (!result) {
      return res.status(404).send("not valid id");
    }
    res.send(result);
  });
};

module.exports = { getCourse };
