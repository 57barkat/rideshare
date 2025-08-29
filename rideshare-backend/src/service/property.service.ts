import { AppDataSource } from "../../ormconfig";  
import { Property } from "../entities/Property";
import { PropertyImage } from "../entities/PropertyImage";
import { uploadBufferToCloudinary, deleteFromCloudinary } from "../utils/cloudinary";

const propertyRepo = AppDataSource.getRepository(Property);
const imageRepo = AppDataSource.getRepository(PropertyImage);

export const PropertyService = {
  async createProperty(payload: Partial<Property>, userId: number) {
    const property = propertyRepo.create({
      ...payload,
      user: { id: userId } as any,
    });
    return propertyRepo.save(property);
  },

  async addImages(propertyId: number, files: Express.Multer.File[]) {
    const property = await propertyRepo.findOne({ where: { id: propertyId } });
    if (!property) throw new Error("Property not found");

    const uploaded: PropertyImage[] = [];
    for (const [i, file] of files.entries()) {
      const result = await uploadBufferToCloudinary(file.buffer, "properties");
      const img = imageRepo.create({
        property,
        image_url: result.secure_url,
        public_id: result.public_id,
        is_primary: i === 0, // first image as primary
      });
      uploaded.push(await imageRepo.save(img));
    }
    return uploaded;
  },

  async getProperty(id: number) {
    return propertyRepo.findOne({
      where: { id },
      relations: ["images", "user"],
      order: { images: { id: "ASC" } },
    });
  },

  async listProperties(query: {
    city?: string;
    purpose?: "rent" | "sale";
    type?: "house" | "apartment" | "shop" | "office" | "land";
    minPrice?: number;
    maxPrice?: number;
  }) {
    const qb = propertyRepo
      .createQueryBuilder("p")
      .leftJoinAndSelect("p.images", "img")
      .leftJoinAndSelect("p.user", "u")
      .where("p.status = :status", { status: "active" });

    if (query.city) qb.andWhere("p.city ILIKE :city", { city: `%${query.city}%` });
    if (query.purpose) qb.andWhere("p.purpose = :purpose", { purpose: query.purpose });
    if (query.type) qb.andWhere("p.property_type = :type", { type: query.type });
    if (query.minPrice) qb.andWhere("p.price >= :minPrice", { minPrice: query.minPrice });
    if (query.maxPrice) qb.andWhere("p.price <= :maxPrice", { maxPrice: query.maxPrice });

    qb.orderBy("p.created_at", "DESC");
    return qb.getMany();
  },

  async deleteImage(imageId: number) {
    const img = await imageRepo.findOne({ where: { id: imageId }, relations: ["property"] });
    if (!img) throw new Error("Image not found");
    await deleteFromCloudinary(img.public_id);
    await imageRepo.delete({ id: imageId });
    return { success: true };
  },

  async updateProperty(id: number, payload: Partial<Property>, userId: number) {
    const property = await propertyRepo.findOne({ where: { id }, relations: ["user"] });
    if (!property) throw new Error("Property not found");
    if (property.user.id !== userId) throw new Error("Unauthorized");
    Object.assign(property, payload);
    return propertyRepo.save(property);
  },

  async deleteProperty(id: number, userId: number) {
    const property = await propertyRepo.findOne({ where: { id }, relations: ["user"] });
    if (!property) throw new Error("Property not found");
    if (property.user.id !== userId) throw new Error("Unauthorized");
    property.status = "deleted";
    await propertyRepo.save(property);
    return true;
  },
};
