import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import env from "dotenv";
env.config();
if (!process.env.CLOUDINARY_CLOUD_NAME) {
  throw new Error("Missing CLOUDINARY_* env vars");
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

export const uploadBufferToCloudinary = (buffer: Buffer, folder = "properties") =>
  new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (err, result) => {
      if (err || !result) return reject(err);
      resolve(result);
    });
    stream.end(buffer);
  });

export const deleteFromCloudinary = (publicId: string) =>
  cloudinary.uploader.destroy(publicId);
