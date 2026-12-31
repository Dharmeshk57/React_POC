import axios from 'axios';
import { env } from './env';

// One configured Axios instance for the whole app, like a named HttpClient
// registered with AddHttpClient in .NET. Lesson 6 adds auth interceptors here.
export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 10_000, // ms; without it a hung server leaves the UI loading forever
});
