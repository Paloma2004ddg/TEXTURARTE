import api from "./api";

export const getMovimientosHerramientas = () =>
  api.get("/api/movimientos-herramientas");

export const createMovimientoHerramienta = (data) =>
  api.post("/api/movimientos-herramientas", data);

export const updateMovimientoHerramienta = (id, data) =>
  api.put(`/api/movimientos-herramientas/${id}`, data);
