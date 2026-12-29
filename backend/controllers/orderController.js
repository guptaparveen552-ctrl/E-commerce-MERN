const Order = require("../models/order");
const Product = require("../models/product"); // NEW
const sendEmail = require("../utils/sendEmail");

//CREATE NEW ORDER
const addOrderItems = async (req, res, next) => {
  const reduced = []; // NEW
  try {
    const { totalAmount, paymentId, address, items } = req.body;
    if (items && items.length === 0) {
      return res.status(400).json({ message: "no items order" });
    } else {
      // NEW: reduce stock
      for (const item of items || []) {
        const updated =
          item.quantity > 0 &&
          (await Product.findOneAndUpdate(
            { _id: item.productId, stock: { $gte: item.quantity } }, //$gte means quantity is avalble as requrement or not
            { $inc: { stock: -item.quantity } } //$inc with a minus value subtracts from stock.
          ));
        if (!updated) {
          await restoreStock(reduced);
          return res.status(400).json({ message: "Not enough stock" });
        }
        reduced.push(item);
      }

      const order = new Order({
        userId: req.user._id,
        totalAmount,
        paymentId,
        address,
        items,
      });
      const createdOrder = await order.save();
      reduced.length = 0; // NEW: order saved, keep the new stock

      // Send Order Confirmation Email
      const message = `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name},</p>
        <p>Your order has been successfully placed! Order ID: <strong>${createdOrder._id}</strong></p>
        <p>Total Amount Paid: $${totalAmount.toFixed(2)}</p>
        <p>It will be shipped to: ${address.street}, ${address.city}</p>
        <p>Thank you for shopping with ShopNest!</p>
      `;

      try {
        await sendEmail(
          req.user.email,
          "QuickShop Order Confirmation",
          message
        );
      } catch (emailError) {
        console.error("Order confirmation email failed:", emailError);
      }

      res.status(201).json(createdOrder);
    }
  } catch (error) {
    await restoreStock(reduced); // NEW
    res.status(500).json({ message: error.message });
  }
};

// NEW: add stock back if the order fails
async function restoreStock(items) {
  for (const item of items) {
    await Product.updateOne(
      { _id: item.productId },
      { $inc: { stock: item.quantity } }
    );
  }
}

const getMyOrder = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate("userId", "id name");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      const updateOrder = await order.save();
      res.json(updateOrder);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addOrderItems,
  getMyOrder,
  getOrders,
  updateOrderStatus
}