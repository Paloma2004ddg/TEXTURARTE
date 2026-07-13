import axios from "axios";

const API_URL = "http://localhost:8080/etapas";

// ✔ Listar todas las etapas
export const getEtapas = () => axios.get(`${API_URL}/list`);

// ✔ Listar etapas filtradas por obra
export const getEtapasByObra = (obraId) =>
  axios.get(`${API_URL}/obra/${obraId}`);

// ✔ Crear etapa
export const createEtapa = (data) => axios.post(API_URL, data);

// ✔ Actualizar etapa
export const updateEtapa = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

// ✔ Eliminar etapa
export const deleteEtapa = (id) =>
  axios.delete(`${API_URL}/${id}`);
