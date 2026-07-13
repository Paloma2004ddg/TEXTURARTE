// src/services/movimientosFinancierosService.js
import api from "./api";

export const getMovimientosFinancieros = () =>
  api.get("/api/movimientos-financieros");

export const createMovimientoFinanciero = (data) =>
  api.post("/api/movimientos-financieros", data);
