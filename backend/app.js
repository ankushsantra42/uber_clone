const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const express = require("express");
const cookiesParser = require("cookie-parser");

const app = express();
app.use(cors());

// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookiesParser());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Import routes
const userRoutes = require("./routes/user.routes");
const captainRoutes = require("./routes/captain.routes");
const mapRoutes = require("./routes/map.routes");
const rideRoutes = require("./routes/ride.routes");

// Use routes
app.use("/user", userRoutes);
app.use("/captain", captainRoutes);
app.use("/map", mapRoutes);
app.use("/ride", rideRoutes);

// export default app;
module.exports = app;