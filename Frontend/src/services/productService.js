/**
 * PRODUCT SERVICE
 * ASSUMED API CONTRACT:  GET /products  -> { items: Product[] }   GET /products/:id -> Product   GET /categories -> string[]
 * Product shape = see mockData.js. Currently served from local MOCK data.
 */
import { api } from './api.js';
import { products, categories } from './mockData.js';
const USE_MOCK = true;
const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const productService = {
  async list() { if (USE_MOCK) { await wait(); return products; } return (await api.get('/products')).data.items; },
  async get(id) { if (USE_MOCK) { await wait(); const p = products.find((x) => String(x.id) === String(id)); if (!p) throw { message: 'Product not found', status: 404 }; return p; } return (await api.get(`/products/${id}`)).data; },
  async categories() { if (USE_MOCK) return categories; return (await api.get('/categories')).data; },
};
// ASSUMED: POST /contact {name,email,subject,message} -> { message }
export const sendContactMessage = async (payload) => { await wait(700); return { message: 'Message sent (mock).', payload }; };
