/* eslint-disable dot-notation */
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import config from './config';

const server = axios.create({
    baseURL: config.serverUrl,
});

server.defaults.headers.post['Content-Type'] = 'application/json';

export const setToken = (token) => {
    AsyncStorage.setItem('token', token);
    server.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export const clearToken = () => {
    AsyncStorage.removeItem('token');
    server.defaults.headers.common['Authorization'] = '';
};

export default server;
