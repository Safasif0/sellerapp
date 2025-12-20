import API from "./auth.api";

export const getSellerFlags = () => API.get("/flags/seller");

export const updateFlagStatus = (id, status) =>
  API.put(`/flags/${id}`, { status });

export const deleteProduct = (id) =>
  API.delete(`/products/seller/${id}`);
