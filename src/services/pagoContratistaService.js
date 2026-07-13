import api from "./api";

export const getPagosContratistas = () =>
  api.get("/api/pagos");

export const createPagoContratista = (data) =>
  api.post("/api/pagos", data);

export const updatePagoContratista = (id, data) =>
  api.put(`/api/pagos/${id}`, data);
