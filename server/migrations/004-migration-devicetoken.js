"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface
      .createTable("deviceTokens", {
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
        createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
        updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
        },
      })
      .then(() => {
        queryInterface.addConstraint("deviceTokens", {
          fields: ["user_id"],
          type: "foreign key",
          name: "fk_device_id",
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
    await queryInterface.dropTable("deviceTokens");
  },
};
