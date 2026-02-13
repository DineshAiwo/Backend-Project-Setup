var express = require('express')
var router = express.Router()
var {insertUser,getUser,userGetAll,updateUser}= require('../server/controller/user/index')

const { authenticateToken } = require("../utills/jwtToken");
router.use(authenticateToken);
// router.post('/insertuser',insertUser)
router.get(['/getuser/:id','/'],getUser)
router.get('/getusers',userGetAll)
router.put(['/updateuser/:id','/'],updateUser)

module.exports = router