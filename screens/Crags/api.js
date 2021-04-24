import server from '../../lib/api';

export const getCrags = async () => {
    const res = await server.get('crags/recursive');
    return res.data;
};

export default {
    getCrags,
};
