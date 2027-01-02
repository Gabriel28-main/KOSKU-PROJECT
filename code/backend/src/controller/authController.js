import authServices from "../services/authServices.js";

export const register = async (req, res) => {
  try {
    const data = req.body;

    const result = await authServices.register(data);

    return res.status(201).json({
      success: true,
      message: "berhasil melakukan registerasi",
    });
  } catch (err) {
    return res.status(err.statusCode ?? 500).json({
      success: false,
      message: err.message ?? "INTERNAL SERVER ERROR",
    });
  }
};

export const login = async (req, res) => {
  try {
    const data = req.body;

    const result = await authServices.login(data);

    return res.status(201).json({
      success: true,
      message: "Login Berhasil",
      data: {
        token: result.token,
        payload: result.payload,
      },
    });
  } catch (err) {
    return res.status(err.statusCode ?? 500).json({
      success: false,
      message: err.message,
    });
  }
};
