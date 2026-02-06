const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "cert_chain",
});

db.connect((err) => {
  if (err) {
    console.log("DB connection failed");
  } else {
    console.log("MySQL connected");
  }
});

module.exports = db;
