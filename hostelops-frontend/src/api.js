import axios from "axios";

const API = axios.create({
  baseURL: "/api", // Nginx forwards /api/* to backend
});

export default API;