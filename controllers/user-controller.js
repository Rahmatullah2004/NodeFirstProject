const userModel = require("../models/user-model");
const joi = require("joi");
const _ = require("lodash");
const bcrypt = require("bcrypt");

const register = async (req, res, next) => {
  const schema = {
    name: joi.string().min(3).required().messages({
      "string.min": "name must be atleast more then 2 character",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
  };
  const validUser = joi.object(schema).validate(req.body);
  if (validUser.error)
    return res.status(400).send(validUser.error.details[0].message);
  const user = await userModel.getUserByEmail(req.body.email);
  if (user) return res.status(400).send("user already exist");
  const hashedPassword = await bcrypt.hash(req.body.password, 12);
  console.log(hashedPassword);
  // userModel.register(req.body.name, req.body.email, req.body.password);
  const newUser = await userModel.getUserByEmail(req.body.email);
  // res.send(_.pick(newUser, ["id", "name", "email"]));
  res.send("newUser");
};
const login = async (req, res, next) => {};
module.exports = { register, login };
