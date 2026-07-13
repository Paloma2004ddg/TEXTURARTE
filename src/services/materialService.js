import api from "../services/api";

export const getMateriales = () => api.get("/api/materiales");
export const createMaterial = (data) => api.post("/api/materiales", data);
export const updateMaterial = (id, data) =>
  api.put(`/materiales/${id}`, data);
export const deleteMaterial = (id) =>
  api.delete(`/materiales/${id}`);
