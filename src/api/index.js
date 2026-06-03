import { request } from '../utils/request.js';

export const getCategories = () => request('/categories');
export const getProducts = (params) => {
  const q = Object.entries(params || {})
    .filter(([, v]) => v !== '' && v !== undefined)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join('&');
  return request(`/products${q ? '?' + q : ''}`);
};
export const getProduct = (id) => request(`/products/${id}`);
export const createOrder = (data) =>
  request('/orders', { method: 'POST', data });
export const getOrders = (openid, page = 1) =>
  request(`/orders?openid=${encodeURIComponent(openid)}&page=${page}&pageSize=10`);
export const getOrder = (id) => request(`/orders/${id}`);
