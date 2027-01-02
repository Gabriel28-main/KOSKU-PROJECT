import userModels from "../models/userModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import errorThrower from "../utils/errorThrower.js";

const register = async (data) => {
  const { username, email, password } = data;

  if (!username || !email || !password) {
    errorThrower("kolom name/email/password wajib diisi!", 400);
  }

  const usernameExist = await userModels.findByUsername(username);
  if (usernameExist) {
    throw errorThrower(
      "username telah digunakan, silahkan gunakan username lain",
      401,
    );
  }

  const emailExist = await userModels.findByEmail(email);
  if (emailExist) {
    throw errorThrower("email telah digunakan, silahkan gunakan email lain", 401);
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newData = {
    username,
    email,
    password: hashedPassword,
  };

  const result = await userModels.createNewUser(newData);

  return result;
};

const login = async (data) => {
  const { username, password } = data;

  if (!username || !email || !password) {
    throw errorThrower("kolom name/email/password wajib diisi!", 400);
  }

  const findUsername = userModels.findByUsername(username)

  if (!findUsername) {
    throw errorThrower('username tidak terdaftar', 404)
  }

  const comparePassword = await bcrypt.compare(password, findUsername.password)

  if (!comparePassword) {
    throw errorThrower('password salah', 403)
  }

  const jwt_secret = process.env.JWT_SECRET
  const expiresIn = process.env.EXPIRESIN

  const payload = {
    username,
    email,
    role
  }

  const token = jwt.sign(payload, jwt_secret, { expiresIn })

  return { token, payload }
};

export default {
  register,
  login
}
