import api from "./api";   // ✅ BIEN

export const getHerramientasPersonales = () =>
  api.get("/api/herramientasPersonales");

export const createHerramientaPersonal = (data) =>
  api.post("/api/herramientasPersonales", data);

export const updateHerramientaPersonal = (id, data) =>
  api.put(`/api/herramientasPersonales/${id}`, data);
