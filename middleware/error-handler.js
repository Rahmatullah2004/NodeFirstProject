const errorHandler = (req, res, next) => {
  res.status(400).send("something faild!");
  next();
};
module.exports = errorHandler;
