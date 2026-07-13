import api from "./api";

export const login = async (usuario, clave) => {
  const res = await api.post("/api/auth/login", {
    usuario,
    clave,
  });

  // guardamos el usuario logueado
  localStorage.setItem("usuario", JSON.stringify(res.data));
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("usuario");
};

export const getUsuarioLogueado = () => {
  const data = localStorage.getItem("usuario");
  return data ? JSON.parse(data) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("usuario");
};
