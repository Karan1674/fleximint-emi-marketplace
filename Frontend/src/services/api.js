import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export const getProducts = async (filters) => {
  const response = await API.get("/products", {
  params: {
    ...filters,
    brands: filters.brands.join(",")
  }
});
  return response;
};

export const getProductBySlug = async (slug) => {
  const response = await API.get(`/products/${slug}`);
  return response;
};