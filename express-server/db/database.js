const { Sequelize } = require("sequelize");          // Sequelize fucntion called. It is an ORM.
require("dotenv").config();

const isTestEnvironment = process.env.NODE_ENV === 'testdb'; //testing

console.log(`Running in ${isTestEnvironment ? 'TEST' : 'DEVELOPMENT' } mode .`);

const sequelize = new Sequelize(process.env.DB_NAME,
    process.env.DB_USER, process.env.DB_PASS, {
        host: process.env.DB_HOST,
        dialect: "mysql",
        logging: false,
    });
 

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connected successfully.");
    }   catch (error) {
        console.error("Unable to connect to the database:", error);
    }
};
 
module.exports = { sequelize, connectDB };