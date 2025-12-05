import axios from "axios";
const API = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    }
});

export const getMaterias = () => API.get("/materias");
export const createMateria = (data) => API.post("/materias", data);
export const updateMateria = (id, data) => API.put(`/materias/${id}`, data);
export const deleteMateria = (id) => API.delete(`/materias/${id}`)
