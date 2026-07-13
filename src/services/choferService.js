import api from "./api";

export const getChoferes = () => api.get("/api/choferes");

export const createChofer = (data) => api.post("/api/choferes", data);

export const updateChofer = (id, data) =>
  api.put(`/api/choferes/${id}`, data);

export const deleteChofer = (id) =>
  api.delete(`/api/choferes/${id}`);
