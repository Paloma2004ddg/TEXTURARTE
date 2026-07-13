import api from "./api";

export const getDetallesByCompra = (compraId) =>
  api.get(`/api/compras/${compraId}/detalles`);

export const createDetalleCompra = (compraId, data) =>
  api.post(`/api/compras/${compraId}/detalles`, data);

export const deleteDetalleCompra = (compraId, id) =>
  api.delete(`/api/compras/${compraId}/detalles/${id}`);
