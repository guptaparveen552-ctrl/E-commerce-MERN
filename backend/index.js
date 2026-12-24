const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db.js");
dotenv.config();
connectDB();

const authRouter = require("./routes/authRouter");
const productRouter = require("./routes/productRouter");
const paymentRouter = require("./routes/paymentRouter");
const orderRouter = require("./routes/orderRouter");
const analyticsRouter = require("./routes/analyticsRouter");

const app = express();
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000", process.env.FRONTEND_URL],
  credentials:true
}
));
app.use(express.json());
app.use(express.urlencoded({extended:true}));  

app.get("/", (req, res) => {
  console.log("quickshop backend is working");
  res.send("quickshop backend is working");
});

app.use('/auth', authRouter);
app.use('/products', productRouter);
app.use("/payment", paymentRouter);
app.use("/order", orderRouter);
app.use("/analytics", analyticsRouter);

//serve frontend in production

if(process.env.NODE_ENV === 'production'){
  app.use(express.static(Path2D.join(__dirname,'../frontend/build')));

  app.use( (req,res,next)=>{
    res.sendFile(Path.resolve(__dirname, "../frontend/build/index.html"));
  })
}else{
  app.get('/', (req,res)=>{
    res.send('ShopNest API is running in Development mode...');
  });
};

// The port comes from the .env file.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});