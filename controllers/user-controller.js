const userModel = require("../models/user-model");
require("dotenv").config();
const joi = require("joi");
const lodash = require("lodash");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  const schema = {
    name: joi.string().min(3).max(100).required().messages({
      "string.min": "تعداد کمتر کارکتر",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(6).max(50).required(),
  };
  const validatedUser = joi.object(schema).validate(req.body);
  console.log(validatedUser);
  if (validatedUser.error) {
    return res.status(400).send(validatedUser.error.details[0].message);
  }

  const user = await userModel.getUserByEmail(req.body.email);
  if (user) {
    return res.status(400).send("user already exist");
  }
  const hashedPassword = await bcrypt.hash(req.body.password, 12);
  const result = await userModel.insertUser(
    req.body.name,
    req.body.email,
    hashedPassword,
  );
  const newUser = await userModel.getUserByEmail(req.body.email);
  const token = jwt.sign(
    { id: newUser.id, name: newUser.name },
    process.env.SECRET_KEY,
  );
  res
    .header("Authorization", token)
    .send(lodash.pick(newUser, ["id", "name", "email"]));
};
const login = async (req, res, next) => {
  const schema = {
    email: joi.string().email().required(),
    password: joi.string().min(6).max(50).required(),
  };
  const validatedUser = joi.object(schema).validate(req.body);
  console.log(validatedUser);
  if (validatedUser.error) {
    return res.status(400).send(validatedUser.error.details[0].message);
  }
  const user = await userModel.getUserByEmail(req.body.email);
  if (!user) {
    return res.status(400).send("email or password is not correct");
  }
  const validPassword = await bcrypt.compare(req.body.password, user.Password);

  if (!validPassword) {
    return res.status(400).send("email or passworddd is not correct");
  }
  // const token = jwt.sign(
  //   { id: user.id, name: user.name },
  //   process.env.SECRET_KEY,
  // );
  res.send("login");
};

module.exports = { register, login };
