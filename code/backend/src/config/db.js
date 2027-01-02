import mysql, { Connection } from "mysql2";
import { configDotenv } from "dotenv";

configDotenv();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const db = pool.promise();

pool.getConnection((err, connection) => {
  if (connection) {
    console.log(`berhasil terhubung ke ${process.env.DB_NAME}`);
    connection.release();
  } else {
    console.log(`terjadi error pada database: ${err}`);
  }
});

export default db
