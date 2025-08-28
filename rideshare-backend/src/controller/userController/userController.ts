import { Request, Response } from "express";
import {
  createUser,
  loginUserService,
} from "../../service/userService/userService";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password, phoneNumber, address, zipcode } = req.body;
    const token = await createUser({
      name,
      email,
      password,
      phoneNumber,
      address,
      zipcode,
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    });
    return res.status(201).json({ token, status: "success" });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const token = await loginUserService(email, password);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    });
    return res.status(200).json({ token, status: "success" });
  } catch (err: any) {
    return res.status(401).json({ error: err.message });
  }
};
// export const logout = async (req, res) => {
//   const userId = req.user.id;
//   await redis.del(`session:${userId}`);
//   res.json({ message: "Logged out successfully" });
// };
