import axios from "axios";

const api = axios.create({
  baseURL: "https://react-project-backend-k2mk.onrender.com"
});

export default api;