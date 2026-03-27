import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add access token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  // Add device token if exists
  const deviceToken = localStorage.getItem('device_token');
  if (deviceToken) {
    config.headers['X-Device-Token'] = deviceToken;
  }
  
  return config;
});

// Interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');
      
      if (refreshToken) {
        try {
          const res = await axios.post('http://localhost:8000/api/v1/auth/refresh/', {
            refresh: refreshToken,
          });
          
          if (res.data.success) {
            const { access, refresh } = res.data.data.token;
            localStorage.setItem('access_token', access);
            localStorage.setItem('refresh_token', refresh);
            originalRequest.headers.Authorization = `Bearer ${access}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          // Refresh token failed, logout user
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.dispatchEvent(new Event('auth-logout'));
        }
      }
    }
    
    return Promise.reject(error.response?.data || error.message);
  }
);

export default api;
