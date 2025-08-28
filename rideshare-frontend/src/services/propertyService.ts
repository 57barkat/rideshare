// src/services/propertyService.ts
import api from "./apiService/api";

export const uploadPropertyImages = async (
  propertyId: number,
  images: File[]
) => {
  const formData = new FormData();
  images.forEach((file) => {
    formData.append("images", file);
  });

  const res = await api.post(`/properties/${propertyId}/images`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};
