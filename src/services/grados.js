import axios from "axios";
const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getGrados = () => API.get("/grados");
export const createGrado = (data) => API.post("/grados", data);
export const updateGrado = (id, data) => API.put(`/grados/${id}`, data);
export const deleteGrado = (id) => API.delete(`/grados/${id}`);
