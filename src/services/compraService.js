import api from "./api";

export const getCompras = () => api.get("/api/compras");

export const getCompraById = (id) =>
  api.get(`/api/compras/${id}`);

export const createCompra = (data) =>
  api.post("/api/compras", data);
