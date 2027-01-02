import db from "../config/db.js";

const createNewUser = async (data) => {
  const { username, email, password } = data;
  const [result] = await db.execute(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, password],
  );
  return result;
};

const showMyData = async (userId) => {
  const [rows] = await db.query(
    "SELECT username, email, role, created_at FROM users where id = ?",
    [userId],
  );
  return rows[0];
};

const showAllUser = async () => {
  const [rows] = await db.query(
    "SELECT * FROM users",
  );
  return rows;
};

const changePassword = async (newPassword, userId) => {
  const [result] = await db.execute(
    "UPDATE users SET password = ? WHERE id = ?",
    [newPassword, userId],
  );
  return result;
};

const findByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
  );
  return rows[0];
};

const findByUsername = async (username) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE username = ?",
    [username],
  );
  return rows[0];
};

export default {
  createNewUser,
  showAllUser,
  showMyData,
  changePassword,
  findByEmail,
  findByUsername,
};
