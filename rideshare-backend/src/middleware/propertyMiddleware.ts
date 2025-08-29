import { Request, Response, NextFunction } from "express";
import { AppDataSource } from "../../ormconfig";
import { Property } from "../entities/Property";

export async function propertyOwnerMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const propertyRepo = AppDataSource.getRepository(Property);
  const property = await propertyRepo.findOne({ where: { id: Number(req.params.id) }, relations: ["user"] });
  if (!property) return res.status(404).json({ success: false, error: "Property not found" });
  // @ts-ignore
  if (property.user.id !== req.user.id) return res.status(403).json({ success: false, error: "Forbidden" });
  // @ts-ignore
  req.property = property;
  next();
}
