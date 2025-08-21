const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRouters = require("./routes/auth.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/auth", authRouters);

app.use(errorHandler);

if (process.env.NODE_ENV !== "test") {
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));
}

module.exports = app;
