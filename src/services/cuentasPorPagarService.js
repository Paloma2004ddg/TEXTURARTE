// src/services/cuentasPorPagarService.js
import api from "./api";

export const getCuentasPorPagar = () => api.get("/api/cuentas-por-pagar");
export const createCuentaPorPagar = (data) => api.post("/api/cuentas-por-pagar", data);
export const updateCuentaPorPagar = (id, data) =>
  api.put(`/api/cuentas-por-pagar/${id}`, data);
