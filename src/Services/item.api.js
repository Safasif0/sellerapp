import API from "./auth.api";

// ================= PRODUCTS =================

// add product
export const addItem = (formData) =>
  API.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// my products
export const getMyItems = () => API.get("/products/me");

// get one product
export const getProductById = (id) => API.get(`/products/${id}`);

// update without image
export const updateItem = (id, data) => API.put(`/products/${id}`, data);

// update with image
export const updateItemWithImage = (id, formData) =>
  API.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// seller delete product
export const deleteProductBySeller = (id) =>
  API.delete(`/products/seller/${id}`);

// alias
export const deleteItem = deleteProductBySeller;

// ================= REVIEWS =================

// ⭐ GET SELLER REVIEWS (FINAL – CORRECT)
export const getSellerReviews = () =>
  API.get("/orders/seller/reviews");
