var express = require('express')
var router = express.Router()
var {logIn,userSignup,otpMail,otpVerification,forgotPassword}= require('../server/controller/login')


router.post('/login',logIn)
router.post('/signup',userSignup)
router.post("/otpMail", otpMail);
router.post("/otpVerification",otpVerification);
router.post('/forgotpassword',forgotPassword)

module.exports = router