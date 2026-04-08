const userModel = require("../models/user-model");
const joi = require("joi");

const register = async (req, res, next) => {
  const schema = {
    name: joi.string().min(3).required().message({
      "string.min": "wee",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
  };
  const validUser = joi.object(schema).validate(req.body);
  if (validUser.error) res.status(400).send(validUser.error.details[0].message);
  res.send("ok");
};
const login = async (req, res, next) => {};
module.exports = { register, login };
