const mysql = require("mysql2")
require('dotenv').config()

const mysqlpool = mysql.createPool({
    host:process.env.sql_host,
    user:process.env.sql_user,
    password:process.env.sql_password,
    database:process.env.sql_database
}).promise()

module.exports = mysqlpool