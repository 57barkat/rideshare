import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { saveUser } from "../../utils/userUtils";
import { User } from "../../entities/User";
import { AppDataSource } from "../../../ormconfig";
import redis from "../../../redis";

// ...existing code...

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  address: string;
  zipcode: string;
};

export const createUser = async (input: CreateUserInput): Promise<string> => {
  // Hash password
  const hashedPassword = await bcrypt.hash(input.password, 10);

  // Save user (implement saveUser in utils)
  const user = await saveUser({
    ...input,
    password: hashedPassword,
  });

  // Generate JWT
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1d" }
  );
  await redis.set(`session:${user.id}`, token, "EX", 3600);
  return token;
};

export const loginUserService = async (email: string, password: string): Promise<string> => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOneBy({ email });
    if (!user) {
      throw new Error("Invalid email or password");
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new Error("Invalid email or password");
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );
    await redis.set(`session:${user.id}`, token, "EX", 3600);
    return token;
  } catch (error) {
    // You can log the error here if needed
    throw new Error(`Login failed: ${error instanceof Error ? error.message : String(error)}`);
  }
};
