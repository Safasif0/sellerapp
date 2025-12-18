import API from "./auth.api";

export const addItem = (formData) =>
  API.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getMyItems = () => API.get("/products/me");

// ✅ delete
export const deleteItem = (id) => API.delete(`/products/${id}`);

// ✅ get one product
export const getProductById = (id) => API.get(`/products/${id}`);

// ✅ update (بدون صورة)
export const updateItem = (id, data) => API.put(`/products/${id}`, data);

// ✅ update (مع صورة)
export const updateItemWithImage = (id, formData) =>
  API.put(`/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
