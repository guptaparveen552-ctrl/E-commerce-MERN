const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
  userId: {type: mongoose.Schema.Types.ObjectId, ref:'User', require:'true'},
  items: [{
    productId: {type: mongoose.Schema.Types.ObjectId, ref:'Product', require:'true'},
    quantity : {type: Number, require:'true', min:1},
    price: {type:Number, require:'true'}
  }],
  totalAmount: {type:Number, require:'true'},
  address: {
    fullName: {type: String, require:'true'},
    street: {type: String, require:'true'},
    city: {type: String, require:'true'},
    postalCode: {type: String, require:'true'},
    country: {type: String, require:'true'},
  },
  paymentId: {type:String},
  status: {type:String, enum:['pending','shipping','delivered'], default:'pending'}
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);