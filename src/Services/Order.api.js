import API from "./auth.api";

// ✅ الصح
export const getMyOrders = () => API.get("/orders/seller");

export const getOrderById = (id) => API.get(`/orders/${id}`);

export const updateOrderStatus = (id, status) =>
  API.put(`/orders/${id}/status`, { status });
