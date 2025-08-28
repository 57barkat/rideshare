import { Router } from "express";
import {
  registerUser,
  loginUser,
} from "../../controller/userController/userController";
import Joi from "joi";
import { Request, Response } from "express";

// Joi schema for validation
const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  confirmPassword: Joi.string().valid(Joi.ref("password")).required(),
  phoneNumber: Joi.string().required(),
  address: Joi.string().required(),
  zipcode: Joi.string().required(),
});

// Joi schema for login
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const userRouter = Router();

// Registration route
userRouter.post("/register", async (req: Request, res: Response) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  // Call controller to handle registration
  return registerUser(req, res);
});

// Login route
userRouter.post("/login", async (req: Request, res: Response) => {
  const { error } = loginSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  return loginUser(req, res);
});

export default userRouter;

