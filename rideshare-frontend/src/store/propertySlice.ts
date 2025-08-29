import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createProperty, uploadPropertyImages } from "../services/propertyService";

export const createPropertyThunk = createAsyncThunk(
  "properties/createProperty",
  async (propertyData: unknown) => {
    return await createProperty(propertyData);
  }
);

export const uploadImagesThunk = createAsyncThunk(
  "properties/uploadImages",
  async ({ propertyId, images }: { propertyId: number; images: File[] }) => {
    return await uploadPropertyImages(propertyId, images);
  }
);

interface PropertyState {
  loading: boolean;
  error: string | null;
  images: string[];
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
      .addCase(createPropertyThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPropertyThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createPropertyThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to create property";
      })
      .addCase(uploadImagesThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(uploadImagesThunk.fulfilled, (state, action) => {
        state.loading = false;
        // Store only image URLs, not the whole image objects
        state.images = Array.isArray(action.payload)
          ? action.payload.map((img: { image_url: string }) => img.image_url)
          : [];
      })
      .addCase(uploadImagesThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to upload images";
      });
  },
});

export default propertySlice.reducer;
