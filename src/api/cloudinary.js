import axios from "axios";

export const uploadImage = async (file) => {
  const CLOUD_NAME = "dakqj6g69"; 
  const UPLOAD_PRESET = "texturarte";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await axios.post(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    formData
  );

  return res.data.secure_url; // URL que guardarás en tu backend
};
