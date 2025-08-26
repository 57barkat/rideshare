import axios from 'axios';

const API_URL = 5000;

export const login = async (email: string, password: string) => {
  const res = await axios.post(`${API_URL}/login`, { email, password });
  return res.data;
};

export const register = async (data: { email: string; password: string; name: string }) => {
  const res = await axios.post(`${API_URL}/register`, data);
  return res.data;
};
