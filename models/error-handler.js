const errorHandler = (error, req, res, next) => {
  console.log(error);
  // if (error.name === "notValidateId")
  //   return res.status(404).send("not valid id");
  res.status(400).send("something faild");
};
module.exports = errorHandler;
