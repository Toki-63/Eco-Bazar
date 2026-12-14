/**
 * AUTH SERVICE  (frontend placeholder – no real auth happens here)
 * ASSUMED API CONTRACT (match these in your Express backend, or tell me what you build and I will adapt):
 *   POST /auth/register         body {name,email,password}        -> { user, token }
 *   POST /auth/login            body {email,password}             -> { user, token }
 *   POST /auth/forgot-password  body {email}                      -> { message }
 *   POST /auth/reset-password   body {token,password}             -> { message }
 * Flip USE_MOCK to false once those endpoints exist.
 */
import { api } from './api.js';
const USE_MOCK = true;
const wait = (ms = 700) => new Promise((r) => setTimeout(r, ms));

export const authService = {
  async login(data) {
    if (USE_MOCK) { await wait(); return { user: { name: 'Demo User', email: data.email }, token: 'mock-token' }; }
    return (await api.post('/auth/login', data)).data;
  },
  async register(data) {
    if (USE_MOCK) { await wait(); return { user: { name: data.name, email: data.email }, token: 'mock-token' }; }
    return (await api.post('/auth/register', data)).data;
  },
  async forgotPassword(data) {
    if (USE_MOCK) { await wait(); return { message: 'If this email exists, a reset link was sent (mock).' }; }
    return (await api.post('/auth/forgot-password', data)).data;
  },
};
