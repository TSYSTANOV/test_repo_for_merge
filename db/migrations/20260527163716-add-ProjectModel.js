"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Projects", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      projectStatusId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: "ProjectStatuses",
          key: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      createdBy: {
        type: Sequelize.UUID,
        allowNull: false,
      },
    });
    await queryInterface.addIndex("Projects", ["createdBy"]);

    await queryInterface.addIndex("Projects", ["projectStatusId"]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Projects");
  },
};
