const express = require('express');
const analyticsRouter = express.Router();
const analyticsController = require("../controllers/analyticsController");
const {protect} = require('../middleware/authMiddleware');
const {admin} = require('../middleware/adminMiddleware');

analyticsRouter.get('/', protect, admin, analyticsController.getAdminStatus);

module.exports = analyticsRouter;