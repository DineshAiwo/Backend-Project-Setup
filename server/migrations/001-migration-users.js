"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface
      .createTable("users", {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          allowNull: false,
          primaryKey: true,
        },
        firstName: {
          type: Sequelize.CHAR(255),
          allowNull: false,
        },
        lastName: {
          type: Sequelize.CHAR(255),
          allowNull: false,
        },
        email: {
          type: Sequelize.CHAR(150),
          allowNull: false,
          unique: true,
        },
        password: {
          type: Sequelize.CHAR(200),
          allowNull: false,
        },
        salt: {
          type: Sequelize.STRING(200),
          allowNull: false,
        },
        contact: {
          type: Sequelize.CHAR(10),
          allowNull: false,
          unique: true,
        },
        address: {
          type: Sequelize.CHAR(150),
          allowNull: false,
        },
        street: {
          type: Sequelize.CHAR(100),
          allowNull: false,
        },
        city: {
          type: Sequelize.CHAR(100),
          allowNull: false,
        },
        state: {
          type: Sequelize.CHAR(100),
          allowNull: false,
        },
        country: {
          type: Sequelize.CHAR(50),
          allowNull: false,
        },
        country_code: {
          type: Sequelize.CHAR(5),
          allowNull: false,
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
        status: {
          type: Sequelize.STRING,
          allowNull: false,
          comment: "1- active,  2- pending,  3- disabled",
        },
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        deleteAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
      })
     
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Users");
  },
};
