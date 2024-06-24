import server from '@/lib/server';

const baseUrl = 'user';

export const getUser = async (pushToken: string) => {
  const { data } = await server.get(`${baseUrl}?pushToken=${pushToken}`);

  return data;
};

export const loginUser = async ({ idNumber, dateOfBirth, pushToken }) => {
  const { data } = await server.post(`${baseUrl}/login`, { idNumber, dateOfBirth, pushToken });

  return data;
};
