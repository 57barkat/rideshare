import { Request, Response } from "express";
import { PropertyService } from "../service/property.service";

export const PropertyController = {
  create: async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.id;  
      if (!userId) return res.status(401).json({ message: "Unauthorized" });

      const property = await PropertyService.createProperty(req.body, userId);
      res.status(201).json(property);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },

  addImages: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const files = (req.files as Express.Multer.File[]) || [];
      if (!files.length) return res.status(400).json({ message: "No images provided" });

      const images = await PropertyService.addImages(id, files);
      res.status(201).json(images);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },

  getOne: async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const property = await PropertyService.getProperty(id);
      if (!property) return res.status(404).json({ message: "Not found" });
      res.json(property);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },

  list: async (req: Request, res: Response) => {
    try {
      const { city, purpose, type, minPrice, maxPrice } = req.query as any;
      const list = await PropertyService.listProperties({
        city,
        purpose,
        type,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
      });
      res.json(list);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const property = await PropertyService.updateProperty(Number(req.params.id), req.body, (req as any).user.id);
      res.json({ success: true, property });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  delete: async (req: Request, res: Response) => {
    try {
      await PropertyService.deleteProperty(Number(req.params.id), (req as any).user.id);
      res.json({ success: true });
    } catch (err: any) {
      res.status(400).json({ success: false, error: err.message });
    }
  },

  deleteImage: async (req: Request, res: Response) => {
    try {
      const imageId = Number(req.params.imageId);
      const result = await PropertyService.deleteImage(imageId);
      res.json(result);
    } catch (e: any) {
      res.status(500).json({ message: e.message });
    }
  },
};
