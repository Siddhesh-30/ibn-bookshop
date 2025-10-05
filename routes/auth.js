const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');


router.post('/register', authController.registerUser); // Task 6
router.post('/login', authController.loginUser); // Task 7


module.exports = router;