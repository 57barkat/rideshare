 
import api from "./apiService/api";
export const createProperty = async (propertyData: unknown) => {
  const res = await api.post("/properties", propertyData);
  return res.data;
};  

export const uploadPropertyImages = async (propertyId: number, images: File[]) => {
  const formData = new FormData();
  images.forEach((img) => formData.append("images", img));

  const res = await api.post(`/properties/${propertyId}/images`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};
