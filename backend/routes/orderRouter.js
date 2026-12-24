const express = require('express');
const orderController = require("../controllers/orderController");
const {protect} = require('../middleware/authMiddleware');
const {admin} = require('../middleware/adminMiddleware');

const orderRouter = express.Router();

orderRouter.post('/', protect, orderController.addOrderItems);
orderRouter.get('/', protect, admin, orderController.getOrders);
orderRouter.get('/myOrder', protect, orderController.getMyOrder);
orderRouter.put('/:id/status', protect, admin, orderController.updateOrderStatus);

module.exports = orderRouter;