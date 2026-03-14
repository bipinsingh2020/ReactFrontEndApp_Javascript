import api from "./API";

export const getProducts = () => {
    return api.get("/Product");
};

//export const getProduct = (id) => api.get(`/products/${id}`);

export const addProduct = (product) => api.post("/product/add", product);

export const updateProduct = (id, product) => api.put(`/product/${id}`, product);

export const deleteProduct = (id) => api.delete(`/product/${id}`);