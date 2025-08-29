import { Request, Response } from "express";
import { PropertyService } from "../service/property.service";

// Add this interface to extend Express Request with user
interface AuthRequest extends Request {
  user: { id: number; [key: string]: any };
}

export const PropertyController = {
  async create(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id;
      const property = await PropertyService.createProperty(req.body, userId);
      res.status(201).json({ success: true, property });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async getOne(req: Request, res: Response) {
    try {
      const property = await PropertyService.getProperty(Number(req.params.id));
      if (!property) return res.status(404).json({ success: false, error: "Not found" });
      res.json({ success: true, property });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async list(req: Request, res: Response) {
    try {
      const properties = await PropertyService.listProperties(req.query);
      res.json({ success: true, properties });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async update(req: AuthRequest, res: Response) {
    try {
      const property = await PropertyService.updateProperty(Number(req.params.id), req.body, req.user.id);
      res.json({ success: true, property });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  async delete(req: AuthRequest, res: Response) {
    try {
      await PropertyService.deleteProperty(Number(req.params.id), req.user.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  // ...existing code for addImages, deleteImage...
};
