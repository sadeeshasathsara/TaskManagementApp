import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../constants/apiUrl';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { AuthSession } from '../types';

const httpService = axios.create({
  baseURL: API_BASE_URL,
  timeout: 7000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

httpService.interceptors.request.use(async config => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_SESSION);
    if (raw) {
      const session: AuthSession = JSON.parse(raw);
      if (session?.token) {
        config.headers.Authorization = `Bearer ${session.token}`;
      }
    }
  } catch {
    // Proceed without auth header if storage read fails
  }
  return config;
});

export default httpService;
