const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const User = require('../models/userSchema')
const permission = require('../permissions')
var jwt = require('jsonwebtoken');
const {registrationController,loginController} = require('../controller/authController')

router.post('/registration',registrationController)
router.post('/login',loginController)

module.exports=router