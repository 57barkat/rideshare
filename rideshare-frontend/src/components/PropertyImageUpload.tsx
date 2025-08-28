import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import type { AppDispatch } from "../store/store"; // Add this import
import { uploadImagesThunk } from "../store/propertySlice";
  // Adjust the path if your store file is elsewhere
 

interface Props {
  propertyId: number;
}

const PropertyImageUpload: React.FC<Props> = ({ propertyId }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, images } = useSelector(
    (state: RootState) => state.properties
  );

  const [files, setFiles] = useState<File[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = () => {
    if (files.length > 0) {
      dispatch(uploadImagesThunk({ propertyId, images: files }));
    }
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload Images"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {images.length > 0 && <p>Uploaded {images.length} images!</p>}
    </div>
  );
};

export default PropertyImageUpload;
 
