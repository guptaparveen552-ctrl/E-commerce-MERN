const Razorpay = require('razorpay');
const crypto = require('crypto');
dotenv = require('dotenv').config();

const createOrder = async (req,res,next) => {
  try{
    const amount = Number(req.body.amount);
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }
    if (!keyId || !keySecret || keyId.includes('xxxxx') || keySecret.includes('xxxxx')) {
      return res.status(503).json({ message: 'Razorpay is not configured on the server' });
    }

    const instance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
    const options ={
      amount : Math.round(amount * 100),
      currency : "INR",
      receipt : crypto.randomBytes(10).toString('hex'),
    };
    const order = await instance.orders.create(options);
    res.status(200).json({ ...order, key: keyId });
  }
  catch(err){
    res.status(500).json({message:'server error'});
  }
};

const verifyPayment = async (req,res,next)=>{
  try{
    const {razorpay_order_id, razorpay_payment_id, razorpay_signature}=req.body;
    
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');
      if(generated_signature === razorpay_signature){
        res.status(200).json({message:'Payment verified successfully'});
      }else{
        res.status(400).json({message:'Payment verification faild'});
      }
  }
  catch(err){
    res.status(500).json({message:'Server error'});
  }
};

module.exports = {
  createOrder,
  verifyPayment
}