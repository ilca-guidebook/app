/* eslint-disable dot-notation */
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import appConfig from '../app.json';
import config from './config';

export const TIMEOUT_ERROR = 'timeout';

const server = axios.create({
  baseURL: config.serverUrl,
  timeout: 5000, // TODO: dev
  timeoutErrorMessage: TIMEOUT_ERROR,
});

server.defaults.headers.post['Content-Type'] = 'application/json';

server.defaults.headers.common['ClientVersion'] = appConfig.expo.version;

export const setToken = (token: string) => {
  AsyncStorage.setItem('token', token);
  server.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export const clearToken = () => {
  AsyncStorage.removeItem('token');
  server.defaults.headers.common['Authorization'] = '';
};

export default server;
