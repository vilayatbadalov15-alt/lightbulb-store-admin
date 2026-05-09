const PRODUCT_API = 'http://localhost:8000/api';
const ORDER_API = 'http://localhost:8001/api';

const headers = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
});

export const adminApi = {
  getProducts: () => fetch(`${PRODUCT_API}/products`).then(r => r.json()),
  
  createProduct: (data, token) => fetch(`${PRODUCT_API}/products`, {
    method: 'POST', headers: headers(token), body: JSON.stringify(data)
  }).then(r => r.json()),
  
  updateProduct: (id, data, token) => fetch(`${PRODUCT_API}/products/${id}`, {
    method: 'PUT', headers: headers(token), body: JSON.stringify(data)
  }).then(r => r.json()),
  
  deleteProduct: (id, token) => fetch(`${PRODUCT_API}/products/${id}`, {
    method: 'DELETE', headers: headers(token)
  }).then(r => r.json()),

  getOrders: () => fetch(`${ORDER_API}/orders`).then(r => r.json()),
  
  updateOrderStatus: (id, status, token) => fetch(`${ORDER_API}/orders/${id}/status`, {
    method: 'PUT', headers: headers(token), body: JSON.stringify({ status })
  }).then(r => r.json())
};
