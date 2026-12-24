const express = require('express');
const authRouter = express.Router();
const authController = require("../controllers/authController");
const {protect} = require('../middleware/authMiddleware');
const {admin} = require('../middleware/adminMiddleware');


authRouter.post('/register', authController.registerUser);
authRouter.post('/login', authController.loginUser);
authRouter.get('/users', protect, admin, authController.getUsers);//protect(middleWare) will check user is login or not if login then it will let to access authCOntroller.getUsers.



module.exports = authRouter;
