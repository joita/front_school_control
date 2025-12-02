import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getDocentes = () => API.get("/docentes");
export const createDocente = (data) => API.post("/docentes", data);
export const updateDocente = (id, data) => API.put(`/docentes/${id}`, data);
export const deleteDocente = (id) => API.delete(`/docentes/${id}`);
