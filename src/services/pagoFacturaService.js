import api from "./api";

export const getPagosFactura = () => api.get("/api/pagos-facturas");

export const createPagoFactura = (data) =>
  api.post("/api/pagos-facturas", data);

export const updatePagoFactura = (id, data) =>
  api.put(`/api/pagos-facturas/${id}`, data);
