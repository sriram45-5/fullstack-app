const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Subscriber = sequelize.define("Subscriber", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
});

module.exports = Subscriber;
