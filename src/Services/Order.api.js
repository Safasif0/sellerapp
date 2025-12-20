import API from "./auth.api";

// ================= SELLER =================

// كل أوردرات السيلر
export const getSellerOrders = () =>
  API.get("/orders/seller");

// تفاصيل أوردر
export const getOrderById = (id) =>
  API.get(`/orders/${id}`);

// تغيير حالة الأوردر
export const updateOrderStatus = (id, status) =>
  API.put(`/orders/${id}/status`, { status });

// ================= BUYER =================

// أوردرات الباير
export const getBuyerOrders = () =>
  API.get("/orders/my");

// إنشاء أوردر
export const createOrder = (orderData) =>
  API.post("/orders", orderData);
