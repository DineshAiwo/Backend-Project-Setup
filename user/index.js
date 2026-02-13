const {User} = require('../../models')
const {getDbError} = require('../../../utills/errorHandling')
const insertUser = async (req,res) =>{
    try{

        const {
            firstName,
            lastName,
            email,
            password,
            contact,
            address,
            street,
            city,
            state,
            country_code,
            status,
        } = req.body
     const {dataValues} = await User.create({
    firstName,
    lastName,
    email,
    password,
    contact,
    address,
    street,
    salt:'',
    city,
    state,
    country_code,
    status,
   }) 

   res.status(200).json({
    data:dataValues
    
   })
    }catch(error){
        console.log(error)
        res.status(500).json(getDbError(error))
    }
}
 const getUser = async(req,res) =>{

    try{
       if(req?.params?.id){

        const users = await User.findOne({
            
            where:{id:req?.params?.id}
        })
        if(users){
            res.status(200).json({
                data:users
            })
        }else{
            res.status(400).json({message:'Id does not match'})
        }
       }else{
        res.status(400).json({message:'please provide user id'})
       }
    }catch(error){
        console.log(error)
        res.status(500).json(getDbError(error))
    }
 }

module.exports = {
    insertUser,
    getUser  
}