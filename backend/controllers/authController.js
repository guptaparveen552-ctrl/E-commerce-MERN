const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');


const generateToken = (id)=>{
  return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '30d'});
}

const registerUser = async (req,res,next)=>{
  const{name, email, password} = req.body;
  try{
    const existingUser = await User.findOne({email:email});
    if(existingUser){
      return res.status(400).json({message:'User already exist'});
    }

    const salt = await bcrypt.genSalt(12);
    const hashpassword = await bcrypt.hash(password, salt);

    const user = await User.create({name, email, password:hashpassword});
    if(user){
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const message = `Welcome to QuickShop, ${name}!
      Your otp for QuickShop registretion is: ${otp}`;

      await sendEmail(email, 'Welcom to QuickShop-Your OTP for QuickShop Registretion', message);
      res.status(201).json({
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:generateToken(user._id),

      });
    }else{
      res.status(400).json({message:'invalid user data'});
    }
    
  }
  catch(err){
    console.error('Registration failed:', err);
    return res.status(500).json({message:'server error'});
  }
};

const loginUser = async(req,res,next)=>{
  const{email,password}=req.body;
  try{
    const user=await User.findOne({email});
    if(user && await bcrypt.compare(password, user.password)){
      res.json({
        _id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:generateToken(user._id)
      });
    }else{
      res.status(400).json({message:"Invalid email or password"});
    }

  }catch(err){
    res.status(500).json({message:'Server error'});
  }
};

const getUsers = async (req,res,next) => {
  try{
    const users = await User.find({}).select('-password');
    res.json(users);
  }catch(err){
    res.status(500).json({message:'server error'});
  }
};

module.exports={
  registerUser,
  loginUser,
  getUsers
};