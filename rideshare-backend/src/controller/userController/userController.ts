import { Request, Response } from "express";
import { createUser, loginUserService } from "../../service/userService/userService";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { email, password, phoneNumber, address, zipcode } = req.body;
    const token = await createUser({ email, password, phoneNumber, address, zipcode });
    return res.status(201).json({ token });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const token = await loginUserService(email, password);
    return res.status(200).json({ token });
  } catch (err: any) {
    return res.status(401).json({ error: err.message });
  }
};