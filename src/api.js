import axios from 'axios';

const api = axios.create({
  baseURL: 'https://back-end-inspiration-board-ddwk.onrender.com'
});

export default api;
