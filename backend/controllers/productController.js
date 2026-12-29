const fs = require('fs/promises'); 
const Product = require('../models/product');
const  cloudinary = require('../config/cloudinary');

// NEW: delete the temporary file in uploads
const removeLocalFile = async (file) => {
  if (!file) return;
  try {
    await fs.unlink(file.path);
  } catch (err) {
    console.log(err);
  }
};

// NEW: delete an image from Cloudinary
const removeCloudImage = async (url) => {
  const match = url && url.match(/\/upload\/(?:v\d+\/)?(.+)\.[^./]+$/);
  if (!match) return;
  try {
    await cloudinary.uploader.destroy(match[1]);
  } catch (err) {
    console.log(err);
  }
};

const getProducts = async (req,res,next)=>{
  try{
    const products= await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  }
  catch(err){
    res.status(500).json({message:'server error'});
  }
};

const getProductById = async (req,res,next)=>{
  try{
    const id = req.params.id;
    const product= await Product.findById(id);
    if(product){
      res.json(product);
    }else{
       res.status(400).json({message:'Product not found'});
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:'server error'});
  }
};

const createProduct = async (req,res,next)=>{
  try{
    const {name,description,price,category,stock}=req.body;
    let imageUrl='';
    if(req.file){
      const result = await cloudinary.uploader.upload(req.file.path);
      imageUrl=result.secure_url;
    }
    const product=new Product({
      name,
      description,
      price,
      category,
      stock,
      imageUrl
    });
    const saveproduct = await product.save();
    res.status(201).json(saveproduct);
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:'server error'});
  }
  finally{
    // await removeLocalFile(req.file); 
  }
};

const updateProduct = async (req,res,next)=>{
  try{
    const {name,description,price,category,stock}=req.body;
    const id=req.params.id;
    const product = await Product.findById(id);
    if(product){
      const oldImage = product.imageUrl; 
      product.name=name||product.name;
      product.description=description||product.description;
      product.price=price||product.price;
      product.category=category||product.category;
      product.stock=stock??product.stock; // CHANGED: allows 0

      if(req.file){
        const result = await cloudinary.uploader.upload(req.file.path);
        product.imageUrl=result.secure_url;
      }
      const saveupload = await product.save();
      if(req.file) await removeCloudImage(oldImage); 
      res.status(201).json(saveupload);
    }else{
      res.status(404).json({message:'Product not found'});
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:'server error'});
  }
  finally{
    // await removeLocalFile(req.file); 
  }
};

const deleteProduct = async (req,res,next)=>{
  try{
    const id = req.params.id;
    const product = await Product.findById(id);
    if(product){
      await product.deleteOne();
      await removeCloudImage(product.imageUrl); 
      res.json({message:'product removed'});
    }
    else{
      res.status(404).json({message:'product not fount'});
    }
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:'server error'});
  }
};

module.exports={
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};