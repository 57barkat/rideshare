import { Router } from "express";
import userRouter from "./userRoutes/user";
import propertyRoutes from "./property.routes";
const router = Router();

router.use("/user", userRouter);
router.use("/properties", propertyRoutes);

export default router;


