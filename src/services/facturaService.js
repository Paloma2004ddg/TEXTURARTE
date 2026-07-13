import api from "./api";

export const getFacturas = () => api.get("/api/facturas");

export const createFactura = (data) => api.post("/api/facturas", data);

export const updateFactura = (id, data) =>
  api.put(`/api/facturas/${id}`, data);
