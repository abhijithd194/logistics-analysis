import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  xsrfCookieName: 'csrftoken',
  xsrfHeaderName: 'X-CSRFToken',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept responses to handle authentication failures (e.g., session expiration)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && (error.response.status === 401 || error.response.status === 403) && !originalRequest._retry) {
      // If the backend says credentials were not provided or expired
      const detail = error.response.data?.detail || error.response.data?.message;
      if (detail && detail.includes('Authentication credentials were not provided')) {
        
        originalRequest._retry = true;

        try {
          // Attempt to silently refresh the cookies by calling the login endpoint
          await axios.get('/api/login/', { withCredentials: true });
          
          // If the refresh succeeds, retry the original request that failed
          return api(originalRequest);
        } catch (refreshError) {
          // If the refresh fails, we have no choice but to log the user out
          localStorage.removeItem('user');
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
