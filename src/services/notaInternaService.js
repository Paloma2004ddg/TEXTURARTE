import api from "./api";

export const getNotasInternas = () => api.get("/api/notas-internas");

export const getNotaInternaById = (id) => api.get(`/api/notas-internas/${id}`);

export const createNotaInterna = (data) => api.post("/api/notas-internas", data);

export const deleteNotaInterna = (id) => api.delete(`/api/notas-internas/${id}`);
