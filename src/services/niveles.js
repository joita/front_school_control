import axios from "axios";
const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getNiveles = () => API.get("/niveles");
export const createNivel = (data) => API.post("/niveles", data);
export const updateNivel = (id, data) => API.put(`/niveles/${id}`, data);
export const deleteNivel = (id) => API.delete(`/niveles/${id}`);
