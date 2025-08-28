import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { uploadImagesThunk } from "../store/propertySlice";
 
 

const UploadPropertyImages: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, images } = useSelector(
    (state: RootState) => state.properties
  );

  const [files, setFiles] = useState<File[]>([]);
  const [propertyId, setPropertyId] = useState<number>(1);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    <div style={{ padding: "20px" }}>
      <h2>Upload Property Images</h2>
      <input
        type="number"
        placeholder="Property ID"
        value={propertyId}
        onChange={(e) => setPropertyId(Number(e.target.value))}
      />
      <input type="file" multiple onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ marginTop: "20px" }}>
        {images.length > 0 &&
          images.map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              alt={`property-${idx}`}
              width="200"
              style={{ margin: "10px" }}
            />
          ))}
      </div>
    </div>
  );
};

export default UploadPropertyImages;
