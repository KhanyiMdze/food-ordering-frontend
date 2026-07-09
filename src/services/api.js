import axios from 'axios';

// Create an axios instance with the base URL
const api = axios.create({
    baseURL: 'http://localhost:8085',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor – add JWT token to every request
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

// Response interceptor – handle token expiry and refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // If error is 401 and we haven't already retried
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (!refreshToken) {
                    // No refresh token available – force logout
                    logoutUser();
                    return Promise.reject(error);
                }

                // Call the refresh endpoint using a fresh axios instance (to avoid interceptor loop)
                const refreshResponse = await axios.post(
                    'http://localhost:8085/api/auth/refresh',
                    { refreshToken }
                );

                const newToken = refreshResponse.data.data.token;
                localStorage.setItem('authToken', newToken);

                // Update the authorization header and retry the original request
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                // Refresh token expired or invalid – logout
                logoutUser();
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

// Helper function to log out the user
function logoutUser() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRoles');
    // Redirect to login page
    if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
    }
}

export default api;