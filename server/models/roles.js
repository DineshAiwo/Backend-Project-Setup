"use strict";
const { Model, Sequelize } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Roles extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Roles.init(
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      name: {
        type: DataTypes.CHAR(100),
        allowNull: false,

        unique: true,
      },
      permissions: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      serial_no: {
        type: DataTypes.CHAR(255),
        allowNull: true,
        unique: true,
      },
      isPrimary: {
        type: DataTypes.CHAR(1),
        allowNull: false,
      },
    },
    {
      sequelize,
    //   paranoid: true,
    //   deletedAt: "deleteAt",
      modelName: "Roles",
      tableName: "roles",
    }
  );
 

  return Roles;
};
