"use strict";
const { Model, Sequelize } = require("sequelize");
var crypto = require("crypto");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    validPassword(password) {
      var hash = crypto
        .pbkdf2Sync(password, this.salt, 1000, 64, `sha512`)
        .toString(`hex`);
      return this.password === hash;
    }
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
    static associate = function (models) {};
  }
  User.init(
    {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        allowNull: false,
        primaryKey: true,
      },
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      email: {
        type: DataTypes.CHAR(150),
        allowNull: false,
        unique: {
          args: true,
          msg: "Email ID already exists",
        },
      },
      password: {
        type: DataTypes.CHAR(255),
        allowNull: false,
      },
      salt: {
        type: DataTypes.CHAR(255),
        allowNull: false,
      },
      contact: {
        type: DataTypes.CHAR(10),
        allowNull: false,
        unique: {
          args: true,
          msg: "Mobile Number already exists",
        },
      },
      address: {
        type: DataTypes.CHAR(150),
        allowNull: true,
      },
      street: {
        type: Sequelize.CHAR(100),
        allowNull: false,
      },
      city: {
        type: DataTypes.CHAR(100),
        allowNull: true,
      },
      state: {
        type: DataTypes.CHAR(100),
        allowNull: true,
      },

      country_code: {
        type: DataTypes.CHAR(5),
        allowNull: true,
      },
      gender_type: {
        type: Sequelize.CHAR(1),
        comment: "M-Male F-Female O-Others",
        allowNull: false,
      },
      dob: {
        type:Sequelize.DATEONLY,
        allowNull: false,
      },

      role_id: {
        type: Sequelize.Sequelize.UUID,
        allowNull: false,
      },
      verification_code: {
        type: Sequelize.CHAR(10),
        allowNull: true,
      },
      // expiry_time: {
      //   type: DataTypes.DATE,
      // },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        comment: "1- active,  2- pending,  3- disabled",
      },
    },
    {
      sequelize,
    
      modelName: "User",
      tableName: "users",
    
      hooks: {
        beforeCreate: (User) => {
          User.dataValues.salt = crypto.randomBytes(16).toString("hex");
          User.dataValues.password = crypto
            .pbkdf2Sync(
              User.dataValues.password,
              User.dataValues.salt,
              1000,
              64,
              `sha512`
            )
            .toString(`hex`);
        },
        beforeUpdate: (User) => {
          if (User.dataValues.password) {
            User.dataValues.salt = crypto.randomBytes(16).toString("hex");
            User.dataValues.password = crypto
              .pbkdf2Sync(
                User.dataValues.password,
                User.dataValues.salt,
                1000,
                64,
                `sha512`
              )
              .toString(`hex`);
          }
        },
        beforeBulkCreate: (User) => {
          User.map((values) => {
            values.dataValues.salt = crypto.randomBytes(16).toString("hex");
            values.dataValues.password = crypto
              .pbkdf2Sync(
                values.dataValues.password,
                values.dataValues.salt,
                1000,
                64,
                `sha512`
              )
              .toString(`hex`);
          });
        },
      },
      scopes: {
        test: {
          attributes: {
            include: ["password", "salt"],
          },
        },
      },
      defaultScope: {
        attributes: {
          exclude: ["password", "salt"],
        },
      },
    }
  );

  User.associate = function (models) {
    User.belongsTo(models.Roles, {
      foreignKey: "role_id",
      onDelete: "CASCADE",
    });
  };
  
  return User;
};
