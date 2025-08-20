const express = require("express");
const cors = require("cors");
const authRouters = require("./routes/auth.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRouters);

app.use(errorHandler);

module.exports = app;
