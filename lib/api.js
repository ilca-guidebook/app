import axios from 'axios';

import config from './config';

axios.defaults.headers.post['Content-Type'] = 'application/json';

const server = axios.create({
    baseURL: config.serverUrl,
});

// TODO - call this after login
export const setAuthorization = (token) => {
    server.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

// TODO - call this after logout
export const clearAuthorization = () => {
    server.defaults.headers.common['Authorization'] = '';
};

export default server;
