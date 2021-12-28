import server from '../server';

export const getCrags = async () => {
    const res = await server.get('content');
    return res.data;
};

export default {
    getCrags,
};
