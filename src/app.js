const express = require("express");
const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Holi Image API Running 🚀");
});

// Static Folder
app.use("/uploads", express.static("uploads"));

const holiRoutes = require("./routes/holiRoutes");
app.use("/api/holi", holiRoutes);

const errorHandler = require("./middlewares/errorMiddleware");
app.use(errorHandler);

module.exports = app;