import api from "./api";

export const getUsoMateriales = () =>
  api.get("/api/uso-materiales");

export const createUsoMaterial = (data) =>
  api.post("/api/uso-materiales", data);

export const deleteUsoMaterial = (id) =>
  api.delete(`/api/uso-materiales/${id}`);
