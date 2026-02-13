"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface
      .createTable("teamMembers", {
        id: {
          type: Sequelize.UUID,
          defaultValue: Sequelize.UUIDV4,
          allowNull: false,
          primaryKey: true,
        },

        firstName: {
          type: Sequelize.CHAR(100),
          allowNull: false,
        },
        lastName: {
          type: Sequelize.CHAR(100),
          allowNull: false,
        },
        role_id: {
          type: Sequelize.Sequelize.UUID,
          allowNull: false,
        },
        user_id: {
          type: Sequelize.Sequelize.UUID,
          allowNull: false,
        },

        email: {
          type: Sequelize.CHAR(150),
          allowNull: false,
        },

        phone: {
          type: Sequelize.CHAR(25),
          allowNull: false,
          unique: true,
        },

        gender_type: {
          type: Sequelize.CHAR(1),
          comment: "M-Male F-Female O-Others",
          allowNull: false,
        },
        dob: Sequelize.DATEONLY,

        address: {
          type: Sequelize.CHAR(150),
          allowNull: true,
        },
        status: {
          type: Sequelize.TINYINT(1),
          allowNull: false,
          comment: "1- active,  2- pending,  3- disabled , 4- not-verified ",
        },
        members_serial_no: {
          type: Sequelize.CHAR(255),
          allowNull: false,
          unique: true,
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
      .then(() => {
        queryInterface.addConstraint("teamMembers", {
          fields: ["role_id"],
          type: "foreign key",
          name: "fk_roles_id-1",
          references: {
            table: "roles",
            field: "id",
          },
          onDelete: "CASCADE",
          onupdate: "CASCADE",
        });
      })
      .then(() => {
        queryInterface.addConstraint("teamMembers", {
          fields: ["user_id"],
          type: "foreign key",
          name: "fk_user_id",
          references: {
            table: "users",
            field: "id",
          },
          onDelete: "CASCADE",
          onupdate: "CASCADE",
        });
      });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("teamMembers");
  },
};
