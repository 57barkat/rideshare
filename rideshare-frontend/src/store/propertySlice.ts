// src/redux/slices/propertySlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { uploadPropertyImages } from "../services/propertyService";
 

export const uploadImagesThunk = createAsyncThunk(
  "properties/uploadImages",
  async ({ propertyId, images }: { propertyId: number; images: File[] }) => {
    return await uploadPropertyImages(propertyId, images);
  }
);

interface PropertyState {
  loading: boolean;
  error: string | null;
  images: string[]; // or any[] if your images are not strings
}

const initialState: PropertyState = {
  loading: false,
  error: null,
  images: [],
};

const propertySlice = createSlice({
  name: "properties",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadImagesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(uploadImagesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.images = action.payload; 
      })
      .addCase(uploadImagesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to upload images";
      });
  },
});

export default propertySlice.reducer;
