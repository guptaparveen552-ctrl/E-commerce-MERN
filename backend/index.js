const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config(); // load env before anything uses it

const connectDB = require("./config/db.js");
connectDB();

const authRouter = require("./routes/authRouter");
const productRouter = require("./routes/productRouter");
const paymentRouter = require("./routes/paymentRouter");
const orderRouter = require("./routes/orderRouter");
const analyticsRouter = require("./routes/analyticsRouter");

const app = express();
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000", process.env.FRONTEND_URL],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/products", productRouter);
app.use("/payment", paymentRouter);
app.use("/order", orderRouter);
app.use("/analytics", analyticsRouter);

// serve frontend in production
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(__dirname, "../frontend/build");
  app.use(express.static(buildPath));
  app.use((req, res) => res.sendFile(path.join(buildPath, "index.html")));
} else {
  app.get("/", (req, res) => res.send("ShopNest API is running in Development mode..."));
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));