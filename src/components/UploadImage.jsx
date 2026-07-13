import { useState } from "react";
import { uploadImage } from "../apis/cloudinary";
import { Button } from "@mui/material";

export default function UploadImage({ onUpload }) {
  const [preview, setPreview] = useState(null);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    const url = await uploadImage(file);
    onUpload(url);   // enviamos la URL al padre
  };

  return (
    <div>
      <Button variant="contained" component="label">
        Subir Foto
        <input type="file" hidden onChange={handleFile} />
      </Button>

      {preview && (
        <img
          src={preview}
          alt="preview"
          style={{ width: "150px", marginTop: "10px", borderRadius: "8px" }}
        />
      )}
    </div>
  );
}
