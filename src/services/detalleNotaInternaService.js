import api from "./api";

export const getDetallesByNota = (notaId) =>
  api.get(`/api/detalles-notas/nota/${notaId}`);

export const createDetalleNota = (data) =>
  api.post("/api/detalles-notas", data);

export const deleteDetalleNota = (id) =>
  api.delete(`/api/detalles-notas/${id}`);
