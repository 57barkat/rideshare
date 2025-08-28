import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import redis from "../../../redis";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies?.token;  

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");

    let userId: string | undefined;
    if (typeof decoded === "object" && "id" in decoded) {
      userId = (decoded as jwt.JwtPayload).id as string;
    }
    if (!userId) {
      return res.status(401).json({ error: "Invalid token payload" });
    }

    
    const storedToken = await redis.get(`session:${userId}`);
    if (storedToken !== token) {
      return res.status(401).json({ message: "Session expired or logged out" });
    }

    (req as any).user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};
