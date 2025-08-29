 import api from './apiService/api';

 

export const login = async (email: string, password: string) => {
  const res = await api.post("/user/login", { email, password });
  console.log(res.data);
  return res.data;
};

export const register = async (data: {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
  phoneNumber: string;
  address: string;
  zipcode: string;
}) => {
  const res = await api.post("/user/register", data);
  return res.data;
};


