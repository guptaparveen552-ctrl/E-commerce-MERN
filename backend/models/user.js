const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  name:{type:String, required:true},
  password:{type:String, require:true},
  email:{type:String, require:true, unique:true},
  role:{type:String, enum:['user','admin'], default:'user'},
  verified:{type:Boolean, default:false}
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);