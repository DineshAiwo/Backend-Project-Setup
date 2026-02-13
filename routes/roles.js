var express = require('express')
var router = express.Router()
var {

    insertRoles,
    getRolesList,
    insertPrimaryRoles,
    updateRoles,
    deleteRoles

}= require('../server/controller/roles')


router.post('/insertroles',insertRoles)
router.post('/insertprimaryroles',insertPrimaryRoles)
router.get('/getroles',getRolesList)
router.put(['/updateroles/:id','/'],updateRoles)
router.delete(['/deleteroles/:id','/'],deleteRoles)

module.exports = router