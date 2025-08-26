import { Router } from "express";
import userRouter from "./userRoutes/user";

const router = Router();

router.use("/user", userRouter);

export default router;


