import axios from "axios";

export const HOST = "http://localhost:5000";

const api = axios.create({ baseURL: `${HOST}/api` });

export default api;