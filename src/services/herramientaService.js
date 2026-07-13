import api from "./api";

export const getHerramientas = () => api.get("/api/herramientas");

export const getHerramientaById = (id) =>
  api.get(`/api/herramientas/${id}`);

export const createHerramienta = (data) =>
  api.post("/api/herramientas", data);

export const updateHerramienta = (id, data) =>
  api.put(`/api/herramientas/${id}`, data);
