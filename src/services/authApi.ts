import { api } from '@/services/api';

export const loginApi = async data => {
  const response = await api.post('/login', data);

  return response.data;
};
