const express = require("express");
const router = require("./router/course-route");
const userRouter = require("./router/user-route");
const errorHandler = require("./models/error-handler");

const app = express();
app.use(express.json());

app.use("/api/course", router);
app.use("/api/users", userRouter);

app.use(errorHandler);

app.listen(3500, () => {
  console.log("listening to port 3500");
});
