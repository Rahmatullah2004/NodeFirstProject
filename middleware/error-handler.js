const errorHandler = (error, req, res, next) => {
  console.log(error);
  res.status(400).send("something faild!");
  next();
};
module.exports = errorHandler;
