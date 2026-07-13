// src/services/pagosCxpService.js
import api from "./api";

export const getPagosCxp = () => api.get("/api/pagos-cxp");
export const createPagoCxp = (data) => api.post("/api/pagos-cxp", data);
