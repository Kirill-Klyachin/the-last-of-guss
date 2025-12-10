const STORAGE_TOKEN_KEY = 'user-token';

export const setToken = (token: string) => localStorage.setItem(STORAGE_TOKEN_KEY, token);

export const getToken = () => localStorage.getItem(STORAGE_TOKEN_KEY);

export const removeToken = () => localStorage.removeItem(STORAGE_TOKEN_KEY);
