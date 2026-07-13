import api from "./api";

export const getProduccion = () =>
  api.get("/api/produccion");

export const createProduccion = (data) =>
  api.post("/api/produccion", data);

export const updateProduccion = (id, data) =>
  api.put(`/api/produccion/${id}`, data);