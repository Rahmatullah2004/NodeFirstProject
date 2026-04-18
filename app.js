const express = require("express");
require("dotenv").config();
const courseRoute = require("./router/course-router");
const homeRoute = require("./router/home-router");
const userRoute = require("./router/user-router");
const errorHandler = require("./middleware/error-handler");

const app = express();
app.use(express.json());

const cors = require("cors");
// app.use(cors());
app.use(
  cors({
    // origin: "http://localhost:5173",
    // credentials: true,
    exposedHeaders: ["authorization"],
  }),
);

app.use("/api/courses", courseRoute);
app.use("/", homeRoute);
app.use("/api/users", userRoute);
app.use(errorHandler);

const port = process.env.API_PORT;
app.listen(port, () => {
  console.log(`it is listening to port ${port}`);
});
