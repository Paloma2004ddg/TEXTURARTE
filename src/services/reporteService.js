import api from "./api";

export const getCompras = () => api.get("/api/compras");
export const getUsoMateriales = () => api.get("/api/uso-materiales");
export const getProveedores = () => api.get("/api/proveedores");
export const getObras = () => api.get("/api/obras");
export const getMateriales = () => api.get("/api/materiales");
