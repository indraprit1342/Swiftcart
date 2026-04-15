import axios from 'axios';

const API = axios.create({
 baseURL: 'http://localhost:5001/api',
 withCredentials: true, // Crucial for sending cookies with requests
});

// Optional: Add request/response interceptors for complex logic
API.interceptors.response.use(
 (response) => response,
 (error) => {
 // Global error handler for frontend
 const message = error.response?.data?.message || error.message;
 console.error('API Error:', message);
 return Promise.reject(error);
 }
);

export default API;
