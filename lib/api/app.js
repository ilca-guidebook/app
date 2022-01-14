import server from '../server';

export const checkIfHasNewVersion = async (version) => {
    const res = await server.get(`needUpdate?clientVersion=${version}`);
    return res.data;
};

export default { checkIfHasNewVersion };
