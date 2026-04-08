const courseModel = require("../models/course-model");
const getCourse = async (req, res, next) => {
  try {
    const result = await courseModel.getCourse(req.params.id);
    if (!result) {
      return res.status(400).send("not valid id");
    }
    res.send(result);
  } catch (error) {
    next(error);
  }
};

const getCourses = async (req, res, next) => {
  try {
    const result = await courseModel.getCourses();
    res.send(result);
  } catch (error) {
    next(error);
  }
};

const insertCourse = async (req, res, next) => {
  try {
    if (!req.body.name || req.body.name.length < 3) {
      return res.status(400).send("not valid name");
    }
    const result = await courseModel.insertCourse(req.body.name);
    res.send(result.insertId);
  } catch (error) {
    next(error);
  }
};

const updateCourse = async (req, res, next) => {
  try {
    if (!req.body.name || req.body.name.length < 3) {
      return res.status(400).send("not valid name");
    }
    const result = await courseModel.updateCourse(req.body.name, req.params.id);
    if (!result) {
      return res.status(400).send("not valid id");
    }
    res.send(result);
  } catch (error) {
    next(error);
  }
};

const deleteCourse = async (req, res, next) => {
  try {
    const result = await courseModel.deleteCourse(req.params.id);
    if (!result) {
      return res.status(400).send("not valid id");
    }
    res.send(result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCourse,
  getCourses,
  insertCourse,
  updateCourse,
  deleteCourse,
};
