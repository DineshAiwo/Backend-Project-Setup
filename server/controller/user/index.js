const {User,TeamMember,Roles, Sequelize} = require('../../models')
const {getDbError} = require('../../../utills/errorHandling')
const dbConnection = require("../../config/dbConfig");
const insertUser = async (req,res) =>{
    const transaction = await dbConnection.transaction()
    try{

        const {
            firstName,
            lastName,
            email,
            password,
            contact,
            address,
            gender_type,
            dob,
            street,
            city,
            state,
            country_code,
            status,
            role_id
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
    role_id,
    gender_type,
    dob,
   },
   { transaction }) 
   const roles = await TeamMember.findAll({
    attributes: ["members_serial_no"],
    required: false,
    paranoid: false,

    order: [["createdAt", "DESC"]],
  });

  let matches = roles[0]?.members_serial_no?.match(/(\d+)/);
  if (matches) {
    const currentNumber = parseInt(matches[0], 10);

    const paddedNumber = (currentNumber + 1)
      .toString()
      .padStart(matches[0].length, "0");
    serialNo = `YC-${paddedNumber}`;
  } else {
    serialNo = `YC-001`;
  }
   const { dataValues2 } = await TeamMember.create(
    {
      firstName,
      lastName,
      email,
      phone:contact,
      address,
      user_id: dataValues.id,
      gender_type,
      role_id,
      dob,
      password,
      members_serial_no:serialNo,
      status: 1,
    },
    { transaction }
  );
  await transaction.commit();

   res.status(200).json({
    data:dataValues
    
   })
    }catch(error){
        console.log(error)
        await transaction.rollback();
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
 const userGetAll = async (req,res) =>{
    try{
        const {
            pageNo =1,
            pagesize = 10,
            pagination_required = 'false',
        } = req.query;
    const {count,rows} = await User.findAndCountAll({
 
        include: [
            {
              model: Roles,
              required: false,
              attributes: [],
            },
          ],
          attributes: {
            include: [[Sequelize.col("Role.name"), "role_name"]],
          },
        limit: pagination_required === 'false' ? null : Number(pagesize),
        offset: pagination_required === 'false' ? null : Number(pagination),
    })
    if(rows.length !== 0){
        const response =
          pagination_required === 'false'
            ? { data: rows, totalRecords: count }
            : {
                data: rows,
                totalRecords: count,
                totalPages: Math.ceil(count / pagesize),
                currentPage: pageNo,
                pagesize,
              };
        res.status(200).json(response);

    }else{
        res.status(500).json({message:'No Data Found'}) 
    }
}catch(error){
        console.log(error)
        res.status(500).json(getDbError(error))
    }
}

const updateUser = async (req, res) => {
    try {
     
      if (req?.params?.id) {
        const {
            firstName,
            lastName,
            email,
            password,
            contact,
            address,
            gender_type,
            dob,
            street,
            city,
            state,
            country_code,
            role_id
        } = req.body;
  
        // const member = await TeamMember.findOne({
        //   where: { user_id: user_id },
        // });
        // if (member) {
        //   (member.firstName = firstName),
        //     (member.lastName = lastName),
        //     (member.email = email),
        //     (member.address = address),
        //     (member.gender_type = gender_type),
        //     (member.blood_group_id = blood_group_id),
        //     (member.dob = dob),
        //     (member.phone = phone),
        //     (member.profile_url = profile_url),
        //     await member.save();
        //   const user = await User.findOne({
        //     where: { id: user_id },
        //   });
  
          
        const user = await User.findOne({
          where: { id: req?.params?.id},
        });
       
  
        if (user) {
          (user.firstName = firstName),
            (user.lastName = lastName),
            (user.email = email),
            (user.address = address),
            (user.password = password),
            (user.gender_type = gender_type),
            (user.contact = contact),
            (user.street = street),
            (user.city = city),
            (user.state = state),
            (user.state = state),
            (user.dob = dob),
            (user.role_id = role_id),
            (user.country_code = country_code),
            await user.save();
  
          res.status(200).json({
            userInfo: user,
            message: "Profile  successfully updated",
          });
        }
      }
    } catch (error) {
      console.log(error);
      res.status(500).json(getDbError(error));
    }
  };

module.exports = {
    insertUser,
    getUser,
    userGetAll,
    updateUser
}