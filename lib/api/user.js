import server from '../server';

const baseUrl = 'user';

export const getUser = async () => {
    const { data } = await server.get(`${baseUrl}`);

    return data;
};

export const loginUser = async ({ idNumber, password }) => {
    const { data } = await server.post(`${baseUrl}/login`, { idNumber, password });

    return data;
};
