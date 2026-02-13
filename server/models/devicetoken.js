"use strict";
const { Model, Sequelize } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class devicetoken extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  devicetoken.init(
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      user_id: {
        type: Sequelize.Sequelize.UUID,
        allowNull: false,
      },
      device_token: {
        type: Sequelize.CHAR(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "devicetoken",
      tableName: "deviceTokens",
    }
  );

  return devicetoken;
};
