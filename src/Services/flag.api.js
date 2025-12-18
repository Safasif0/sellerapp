// src/Services/flag.api.js
import API from "./auth.api";

// get all flags (seller)
export const getFlags = () => API.get("/flags");

// get one flag
export const getFlagById = (id) => API.get(`/flags/${id}`);

// update flag status
export const updateFlagStatus = (id, status) =>
  API.put(`/flags/${id}/status`, { status });
