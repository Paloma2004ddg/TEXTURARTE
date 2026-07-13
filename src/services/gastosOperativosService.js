// src/services/gastosOperativosService.js
import api from "./api";

export const getGastosOperativos = () => api.get("/api/gastos-operativos");
export const createGastoOperativo = (data) =>
  api.post("/api/gastos-operativos", data);
