import axios from 'axios';

// Backend URL from ASP.NET Core default
const API_URL = 'https://localhost:44396';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
