import axios from 'axios';

// Create an axios instance with the base URL
const api = axios.create({
    baseURL: 'http://localhost:8085',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add a request interceptor to add the JWT token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;