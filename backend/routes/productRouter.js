const express = require('express');
const productController = require("../controllers/productController");
const {protect} = require('../middleware/authMiddleware');
const {admin} = require('../middleware/adminMiddleware');
const multer = require('multer');
const upload = multer({dest:'uploads/'});

const authRouter = express.Router();

authRouter.get('/', productController.getProducts);
authRouter.post('/', protect, admin, upload.single('image'), productController.createProduct);//protect(middleWare) will check user is login or not if login then it will let to access authCOntroller.getUsers.

authRouter.get("/:id", productController.getProductById);
authRouter.put("/:id", protect, admin, upload.single('image'), productController.updateProduct);
authRouter.delete("/:id",  protect, admin, productController.deleteProduct);


module.exports = authRouter;
