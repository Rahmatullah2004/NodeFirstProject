const userModel = require("../models/user-model");
const joi = require("joi");
const _ = require("lodash");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res, next) => {
  const schema = {
    name: joi.string().min(3).required().messages({
      "string.min": "name must be atleast more then 2 character",
    }),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
  };

  //cehack validation for input
  const validUser = joi.object(schema).validate(req.body);
  if (validUser.error)
    return res.status(400).send(validUser.error.details[0].message);

  // check if user already exist
  const user = await userModel.getUserByEmail(req.body.email);
  if (user) return res.status(400).send("user already exist");

  // hash password before saving to database
  const hashedPassword = await bcrypt.hash(req.body.password, 12);
  await userModel.register(req.body.name, req.body.email, hashedPassword);

  //register user and send the new user
  const newUser = await userModel.getUserByEmail(req.body.email);
  res.send(_.pick(newUser, ["id", "name", "email"]));
};

const login = async (req, res, next) => {
  const schema = {
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
  };

  // cheack validation input
  const validinput = joi.object(schema).validate(req.body);
  if (validinput.error) {
    return res.status(400).send(validinput.error.details[0].message);
  }

  // check if the email exist
  const user = await userModel.getUserByEmail(req.body.email);
  if (!user) {
    return res.status(400).send("email or password is not correct");
  }

  // compare the password with hashed password in database
  const validPassword = await bcrypt.compare(req.body.password, user.password);
  console.log(validPassword);
  if (!validPassword) {
    return res.status(400).send("email or password is not correct");
  }

  // generate token and send to the header
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.SECRET_KEY,
  );
  res
    .header("Authorization", `Bearer ${token}`)
    .json({ message: "Login successfully" });
};

module.exports = { register, login };
