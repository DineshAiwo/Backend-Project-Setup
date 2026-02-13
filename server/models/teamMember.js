"use strict";

const { Model, Sequelize } = require("sequelize");
// const { uploadToS3 } = require("../../utils/s3bucket");
// const dayjs = require("dayjs");
// const { url } = require("../constants/S3BUCKET");
module.exports = (sequelize, DataTypes) => {
  class TeamMember extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  TeamMember.init(
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: true,
        primaryKey: true,
      },

      firstName: {
        type: DataTypes.CHAR(100),
        allowNull: false,
      },
      lastName: {
        type: DataTypes.CHAR(100),
        allowNull: false,
      },

      email: {
        type: DataTypes.CHAR(150),
        allowNull: false,
      },

      phone: {
        type: DataTypes.CHAR(25),
        allowNull: false,
        unique: true,
      },
      role_id: {
        type: Sequelize.Sequelize.UUID,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.Sequelize.UUID,
        allowNull: false,
      },

      gender_type: {
        type: DataTypes.CHAR(1),
        comment: "M-Male F-Female O-Others",
        allowNull: false,
      },
      dob: DataTypes.DATEONLY,
     
    //   profile_url: {
    //     type: DataTypes.TEXT,
    //     allowNull: true,
    //     get() {
    //       const profileUrl = this.getDataValue("profile_url");
    //       if (profileUrl) {
    //         return profileUrl ? `${url}/${profileUrl}` : "";
    //       }
    //       return null;
    //     },
    //     async set(value) {
    //       const profileUrl = value
    //         ? `profile/${this.getDataValue("id")}-${dayjs().toISOString()}.jpg`
    //         : null;
    //       value ? uploadToS3(profileUrl, value) : null;
    //       this.setDataValue("profile_url", profileUrl);
    //     },
    //   },
      members_serial_no: {
        type: DataTypes.CHAR(255),
        allowNull: false,
        unique: true,
      },
      address: {
        type: DataTypes.CHAR(150),
        allowNull: true,
      },
      status: {
        type: DataTypes.TINYINT(1),
        allowNull: false,
        comment: "1- active,  2- pending,  3- disabled , 4- not-verified ",
      },
    },
    {
      sequelize,
      paranoid: true,
      deletedAt: "deleteAt",
      modelName: "TeamMember",
      tableName: "teamMembers",
    }
  );
  TeamMember.associate = function (models) {
    TeamMember.belongsTo(models.Roles, {
      foreignKey: "role_id",
      onDelete: "CASCADE",
    });
    TeamMember.belongsTo(models.User, {
      foreignKey: "user_id",
      onDelete: "CASCADE",
    });
  };
  return TeamMember;
};
