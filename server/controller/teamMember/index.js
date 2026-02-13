const { Sequelize, Op } = require("sequelize");
const { getDbError } = require("../../../utills/errorHandling");
const { User, TeamMember, Roles } = require("../../models");
const dbConnection = require("../../config/dbConfig");

const insertTeamMember = async (req, res) => {
  const transaction = await dbConnection.transaction();
  try {
    const {
      firstName,
      lastName,
      email,
      contact,
      address,
      street,
      gender_type,
      role_id,
      dob,
      password,
    } = req.body;

    const { dataValues } = await User.create(
      {
        firstName,
        lastName,
        email,
        contact,
        address,
        street,
        gender_type,
        role_id,
        dob,
        password,
        status: 1,
        salt:'',
      
      },
      { transaction }
    );
    const teamMembers = await TeamMember.findAll({
      attributes: ["members_serial_no"],
      required: false,
      paranoid: false,

      order: [["members_serial_no", "DESC"]],
    });

    let matches = teamMembers[0]?.members_serial_no?.match(/(\d+)/);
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
        status: 1,
        members_serial_no: serialNo,
        
      },
      { transaction }
    );
    await transaction.commit();
    res.status(200).json({
      MemberInfo: dataValues,
      message: "Team Member successfully added",
    });
  } catch (error) {
    console.log(error);
    await transaction.rollback();
   
    if (error.name === "SequelizeUniqueConstraintError") {
      // If the error is due to unique constraint violation, handle it here
      const errorFields = {};
      error.errors.forEach((err) => {
        errorFields[err.path] = err.message;
      });
      const errorMessage = Object.values(errorFields).join(", ");
      res.status(400).json({ message: errorMessage });
    } else {
      // For other errors, return a generic message
      res
        .status(500)
        .json({ message: "An error occurred while adding team member" });
    }
  }
};

const getTeamMember = async (req, res) => {
  try {
    const { team_member_id } = req.query;

    if (team_member_id) {
      const member = await TeamMember.findOne({
        where: { id: team_member_id },
      });
      if (member) {
        res.status(200).json({
          data: member,
        });
      } else {
        res.status(400).json({ message: "No records found for this memberId" });
      }
    } else {
      res.status(400).json({ message: "Please provide memberId" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error?.parent?.sqlMessage });
  }
};

const TeamMemberGetAll = async (req, res) => {
  try {
    const { pagination_required } = req.query;
    const userEmail = req?.userInfo?.user?.email;
    if (pagination_required === "true") {
      const { pageNo = 1, pagesize = 10 } = req.query;
      const pagination = (pageNo - 1) * pagesize;
      const members = await TeamMember.findAll({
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
        where: {
          email: {
            [Op.ne]: userEmail,
          },
        },
        limit: Number(pagesize),
        offset: Number(pagination),
      });

      const totalRecords = await TeamMember.count({
        col: "id",
        where: {
          email: {
            [Op.ne]: userEmail,
          },
        },
        limit: Number(pagesize),
        offset: Number(pagination),
      });

      res.json({
        data: members,
        totalRecords: totalRecords,
        totalPages: Math.ceil(totalRecords / pagesize),
        currentPage: pageNo,
        pagesize,
      });
    } else if (pagination_required === "false") {
      const members = await TeamMember.findAll({});

      res.status(200).json({
        data: members,
      });
    } else {
      res.status(500).json({ message: "Please give required parameters" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error?.parent?.sqlMessage });
  }
};
const deleteMember = async (req, res) => {
  try {
    if (req?.params?.id) {
      const member = await TeamMember.findOne({
        where: { id: req?.params?.id },
      });

      if (member) {
        member.destroy();
        res.status(200).json({ message: "Team member deleted successfully" });
      } else {
        res.status(400).json({ message: "Team member Id does't exist!" });
      }
    } else {
      res.status(400).json({ message: "Please provide Team member Id" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error?.parent?.sqlMessage });
  }
};
const updateMember = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      user_id,

      gender_type,

      blood_group_id,
      role_id,
      dob,
      id,
      password,
    } = req.body;

    const member = await TeamMember.findOne({
      where: { id: id },
    });
    if (member) {
      (member.firstName = firstName),
        (member.lastName = lastName),
        (member.email = email),
        (member.address = address),
        (member.gender_type = gender_type),
        (member.blood_group_id = blood_group_id),
        (member.dob = dob),
        (member.phone = phone),
        (member.role_id = role_id),
        (member.user_id = user_id),
        await member.save();
      res.status(200).json({
        memberInfo: member?.dataValues,
        message: "Team member  successfully updated",
      });
    } else {
      res.status(400).json({ message: "Team member does't exist!" });
    }
  } catch (error) {
    console.log(error);
    if (error.name === "SequelizeUniqueConstraintError") {
      // If the error is due to unique constraint violation, handle it here
      const errorFields = {};
      error.errors.forEach((err) => {
        errorFields[err.path] = err.message;
      });
      const errorMessage = Object.values(errorFields).join(", ");
      res.status(400).json({ message: errorMessage });
    } else {
      // For other errors, return a generic message
      res
        .status(500)
        .json({ message: "An error occurred while updating team member" });
    }
  }
};

module.exports = {
  insertTeamMember,
  getTeamMember,
  TeamMemberGetAll,
  deleteMember,
  updateMember,
};
