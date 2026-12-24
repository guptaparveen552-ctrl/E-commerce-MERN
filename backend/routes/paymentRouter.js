const express = require("express");
const paymentController = require("../controllers/paymentController");
const paymentRouter = express.Router();

paymentRouter.post('/order', paymentController.createOrder);
paymentRouter.post('/verify', paymentController.verifyPayment);

module.exports = paymentRouter;