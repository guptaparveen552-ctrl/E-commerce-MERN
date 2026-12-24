const Product = require('../models/product');
const Order = require('../models/order');
const User = require('../models/user');

const getAdminStatus = async (req,res,next) => {
  try{
    const totalProducts = await Product.countDocuments({});
    const totalOrders = await Order.countDocuments({});
    const totalUsers = await User.countDocuments({});

    const orders = await Order.find({});
  const totalRevenue = orders.reduce((acc, item) => acc + (item.totalAmount || 0), 0);
    res.json({ totalOrders, totalProducts, totalUsers, totalRevenue });
  }
  catch(err){
    res.status(500).json({message:'server error'});
  }
};

module.exports = {
  getAdminStatus
};