import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getPlanes = () => API.get("/planes");
export const createPlan = (data) => API.post("/planes", data);
export const updatePlan = (id, data) => API.put(`/planes/${id}`, data);
export const deletePlan = (id) => API.delete(`/planes/${id}`);
