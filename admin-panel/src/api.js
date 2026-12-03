
import axios from "axios";

export const HOST = "https://main-project-5z5w.onrender.com";

const api = axios.create({
  baseURL: `${HOST}/api`,
});

export default api;
