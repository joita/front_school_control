import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("token") || ""}`
    },
});

export const getUsers = () => API.get('/users')
export const createUser = (data) => API.post('/users', data)
export const updateUser = (id, data) => API.put(`/users/${id}`, data)
export const deleteUser = (id) => API.delete(`/users/${id}`)
