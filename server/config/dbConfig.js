const { Sequelize } = require("sequelize");
const env = process.env.DB_ENV || "development";
const config = require("./config.json")[env];

console.log("selected-env -->", process.env.DB_ENV);

let dbConnection;
if (config.use_env_variable) {
  dbConnection = new Sequelize(process.env[config.use_env_variable], config);
} else {
  dbConnection = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

module.exports = dbConnection;
