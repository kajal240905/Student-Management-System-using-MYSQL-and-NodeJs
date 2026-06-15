
import mysql from "mysql2/promise";

const con = await mysql.createConnection({
  host: "localhost",
  port: 3307,
  user: "root",
  password: "Kajal@2005",
  database: "student_db",
});

console.log("Connected to MySQL database (Promise-based)");

export default con;



