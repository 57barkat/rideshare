import { Router } from "express";
import multer from "multer";
import { PropertyController } from "../controller/property.controller";
import { validate } from "../middleware/validate";
import { createPropertySchema } from "../validators/property.validator";
import { authMiddleware } from "../middleware/userMiddleware/userMiddleware"; // your existing auth
import { propertyOwnerMiddleware } from "../middleware/propertyMiddleware";

const router = Router();

// multer memory storage – no temp files on disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 8 }, // 5MB each, max 8 files
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) return cb(null, true);
    cb(new Error("Only images are allowed"));
  },
});

// create property (metadata only)
router.post("/", authMiddleware, validate(createPropertySchema), PropertyController.create);

// update property
router.put("/:id", authMiddleware, propertyOwnerMiddleware, PropertyController.update);

// delete property
router.delete("/:id", authMiddleware, propertyOwnerMiddleware, PropertyController.delete);

// upload images for a property
router.post("/:id/images", authMiddleware, upload.array("images", 8), PropertyController.addImages);

// fetch single
router.get("/:id", PropertyController.getOne);

// list (with filters ?city&purpose&type&minPrice&maxPrice)
router.get("/", PropertyController.list);

// delete an image
router.delete("/images/:imageId", authMiddleware, PropertyController.deleteImage);

export default router;
