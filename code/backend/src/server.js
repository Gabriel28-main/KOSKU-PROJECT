import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";

import authRouter from "./router/authRouter.js";

configDotenv();

const app = express();
const port = process.env.PORT;
const host = process.env.host;

app.use(express.json());
app.use(cors());
//
// app.use("/", (req, res) => {
//   return res.status(200).json({
//     success: true,
//     message: `Selamat datang di KOSKU API`,
//   });
// });

app.use("/api/auth", authRouter);

app.listen(port, () => {
  console.log(`server berjalan di http://${host}:${port}`);
});
