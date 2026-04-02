import { authAPI } from './api';
import { AUTH_TOKEN_KEY, USER_STORAGE_KEY } from '../utils/constants';

const authService = {
  /**
   * Login user and store token/user data
   */
  login: async (email, password) => {
    const response = await authAPI.login({ email, password });
    const { token, user } = response.data;
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return { token, user };
  },

  /**
   * Register a new user
   */
  register: async (name, email, password) => {
    const response = await authAPI.register({ name, email, password });
    const { token, user } = response.data;
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return { token, user };
  },

  /**
   * Logout user - clear local storage
   */
  logout: () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
  },

  /**
   * Get stored token
   */
  getToken: () => {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  /**
   * Get stored user data
   */
  getUser: () => {
    try {
      const user = localStorage.getItem(USER_STORAGE_KEY);
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  },

  /**
   * Update stored user profile
   */
  updateUser: (user) => {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  },
};

export default authService;
