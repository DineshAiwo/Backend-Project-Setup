const {Roles} = require("../../models")
const {generatorInvoiceNo} = require('../../../utills/generateInvoice')

const insertRoles = async (req, res) => {
    try {
      const rolesData = req.body;
  
      for (const roleData of rolesData) {
        const { name, permissions } = roleData;
        const roles = await Roles.findAll({
          attributes: ["serial_no"],
          required: false,
          paranoid: false,
  
          order: [["createdAt", "DESC"]],
        });
        let matches = roles[0]?.serial_no?.match(/(\d+)/);
        if (matches) {
          const currentNumber = parseInt(matches[0], 10);
  
          const paddedNumber = (currentNumber + 1)
            .toString()
            .padStart(matches[0].length, "0");
          serialNo = `YC-${paddedNumber}`;
        } else {
          serialNo = `YC-001`;
        }
  
  
        await Roles.create({
          name: name,
          serial_no: serialNo,
          permissions: JSON.stringify(permissions),
          isPrimary: 2,
        });
      }
  
      return res.status(201).json({ message: "Roles inserted successfully" });
    } catch (error) {
      console.error(error);
  
      if (error.name === "SequelizeUniqueConstraintError") {
        res.status(400).json({ message: "Role already available" });
      } else {
        console.log(error);
        res.status(500).json({ message: error?.parent?.sqlMessage });
      }
    }
  };
  const insertPrimaryRoles = async (req, res) => {
    try {
      const rolesData = req.body;
  
      for (const roleData of rolesData) {
        const { name, permissions } = roleData;
        const roles = await Roles.findAll({
          attributes: ["serial_no"],
          required: false,
          paranoid: false,
  
          order: [["createdAt", "DESC"]],
        });
  
        let matches = roles[0]?.serial_no?.match(/(\d+)/);
        if (matches) {
          const currentNumber = parseInt(matches[0], 10);
  
          const paddedNumber = (currentNumber + 1)
            .toString()
            .padStart(matches[0].length, "0");
          serialNo = `YC-${paddedNumber}`;
        } else {
          serialNo = `YC-001`;
        }
  
        await Roles.create({
          name: name,
          serial_no: serialNo,
          permissions: JSON.stringify(permissions),
          isPrimary: 1,
        });
      }
  
      return res
        .status(201)
        .json({ message: "Primary Roles inserted successfully" });
    } catch (error) {
      console.error(error);
  
      if (error.name === "SequelizeUniqueConstraintError") {
        res.status(400).json({ message: "Role already available" });
      } else {
        console.log(error);
        res.status(500).json({ message: error?.parent?.sqlMessage });
      }
    }
  };
  const getRolesList = async (req, res) => {
    try {
      const roles = await Roles.findAll({
        where: { isPrimary: 2 },
      });
  
      res.status(200).json({ data: roles });
    } catch (error) {
      console.log("error", error);
      res.status(500).json({ message: error?.parent?.sqlMessage });
    }
  };
  const deleteRoles = async (req, res) => {
    try {
      if (req?.params?.id) {
        const roles = await Roles.findOne({ where: { id: req?.params?.id } });
        if (roles) {
          roles.destroy();
          res.status(200).json({ message: "Roles deleted successfully" });
        } else {
          res.status(400).json({ message: "Roles Id does't exist!" });
        }
      } else {
        res.status(400).json({ message: "Please provideRolesId" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error?.parent?.sqlMessage });
    }
  };
  
  const updateRoles = async (req, res) => {
    try {
      if (req?.params?.id) {
        const role = await Roles.findOne({ where: { id: req?.params?.id } });
        if (role) {
          const [{ name, permissions }] = req.body;
  
          const roles = await Roles.update(
            {
              name: name,
              permissions: JSON.stringify(permissions),
            },
            { where: { id: req?.params?.id } }
          );
          res.status(200).json({
            designationsInfo: roles?.dataValues,
            message: "Roles successfully updated",
          });
        } else {
          res.status(400).json({ message: "Roles Id does't exist!" });
        }
      } else {
        res.status(400).json({ message: "Please provide userId" });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error?.parent?.sqlMessage });
    }
  };
  module.exports = {
    insertRoles,
    insertPrimaryRoles,
    getRolesList,
    deleteRoles,
    updateRoles
  }