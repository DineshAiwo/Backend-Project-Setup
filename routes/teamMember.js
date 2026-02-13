var express = require('express')
var router = express.Router()
var {insertTeamMember}= require('../server/controller/teamMember/index')

const { authenticateToken } = require("../utills/jwtToken");
router.use(authenticateToken);
router.post('/insertmember',insertTeamMember)
// router.get(['/getuser/:id','/'],getUser)
// router.get('/getusers',userGetAll)
// router.put(['/updateuser/:id','/'],updateUser)

module.exports = router