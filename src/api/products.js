import axios from 'axios';

const productsApi = axios.create({
    baseURL: "http://127.0.0.1:8000/api/productos/"
});

export const getProducts = () => productsApi.get();
export const createProduct = (product) => productsApi.post('', product);
export const updateProduct = (id, product) => productsApi.put(`${id}/`, product);  
export const deleteProduct = (id) => productsApi.delete(`${id}/`);
export const getProductById = (id) => productsApi.get(`${id}/`);