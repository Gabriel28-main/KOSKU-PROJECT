import userModels from "../models/userModels.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import errorThrower from "../utils/errorThrower.js";

const register = async (data) => {
  const { name, email, password } = data;

  if (!name || !email || !password) {
    errorThrower('kolom name/email/password wajib diisi!', 400)
  }

  
};
