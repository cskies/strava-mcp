import axios, { AxiosInstance } from 'axios';
import { StravaAuth } from './auth.js';

export class StravaClient {
  private auth: StravaAuth;
  private http: AxiosInstance;

  constructor(auth: StravaAuth) {
    this.auth = auth;
    this.http = axios.create({ baseURL: 'https://www.strava.com/api/v3' });
  }

  private async headers() {
    const token = await this.auth.getToken();
    return { Authorization: `Bearer ${token}` };
  }

  async get<T = unknown>(path: string, params?: Record<string, unknown>): Promise<T> {
    const { data } = await this.http.get<T>(path, { headers: await this.headers(), params });
    return data;
  }

  async post<T = unknown>(path: string, body?: unknown): Promise<T> {
    const { data } = await this.http.post<T>(path, body, { headers: await this.headers() });
    return data;
  }

  async put<T = unknown>(path: string, body?: unknown): Promise<T> {
    const { data } = await this.http.put<T>(path, body, { headers: await this.headers() });
    return data;
  }

  async delete<T = unknown>(path: string): Promise<T> {
    const { data } = await this.http.delete<T>(path, { headers: await this.headers() });
    return data;
  }
}
