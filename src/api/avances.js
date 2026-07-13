import axios from "axios";

const API_URL = "http://localhost:8080/avances";

// ✔ Listar avances
export const getAvances = () => axios.get(`${API_URL}/list`);

// ✔ Avances por obra
export const getAvancesByObra = (obraId) =>
  axios.get(`${API_URL}/obra/${obraId}`);

// ✔ Crear avance
export const createAvance = (data) => axios.post(API_URL, data);

// ✔ Actualizar avance
export const updateAvance = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

// ✔ Eliminar avance
export const deleteAvance = (id) =>
  axios.delete(`${API_URL}/${id}`);
