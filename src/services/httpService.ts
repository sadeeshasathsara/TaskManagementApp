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

let cachedBaseUrl: string | null = null;

// Normalize IP:port or URL into full /api base URL
export function normalizeApiBaseUrl(raw: string): string {
  let value = raw.trim().replace(/\/+$/, '');
  if (!value) {
    return API_BASE_URL;
  }
  if (!/^https?:\/\//i.test(value)) {
    value = `http://${value}`;
  }
  if (!/\/api$/i.test(value)) {
    value = `${value}/api`;
  }
  return value;
}

// Load stored server base URL
export async function getActiveBaseUrl(): Promise<string> {
  if (cachedBaseUrl) {
    return cachedBaseUrl;
  }
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SERVER_BASE_URL);
    if (stored) {
      cachedBaseUrl = stored;
      httpService.defaults.baseURL = stored;
      return stored;
    }
  } catch {
    // Fallback to default URL
  }
  return API_BASE_URL;
}

// Save custom server base URL
export async function saveServerBaseUrl(raw: string): Promise<string> {
  const normalized = normalizeApiBaseUrl(raw);
  cachedBaseUrl = normalized;
  httpService.defaults.baseURL = normalized;
  await AsyncStorage.setItem(STORAGE_KEYS.SERVER_BASE_URL, normalized);
  return normalized;
}

// Reset server base URL to default
export async function resetServerBaseUrl(): Promise<string> {
  cachedBaseUrl = null;
  httpService.defaults.baseURL = API_BASE_URL;
  await AsyncStorage.removeItem(STORAGE_KEYS.SERVER_BASE_URL);
  return API_BASE_URL;
}

httpService.interceptors.request.use(async config => {
  config.baseURL = await getActiveBaseUrl();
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
