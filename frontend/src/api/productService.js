import API from './axios';

export const getProducts = async () => {
 const { data } = await API.get('/products');
 return data;
};

export const getProductById = async (id) => {
 const { data } = await API.get(`/products/${id}`);
 return data;
};

export const createProduct = async (productData) => {
 const { data } = await API.post('/products', productData);
 return data;
};

export const updateProduct = async (id, productData) => {
 const { data } = await API.put(`/products/${id}`, productData);
 return data;
};

export const deleteProduct = async (id) => {
 await API.delete(`/products/${id}`);
};

export const getCategories = async () => {
 const { data } = await API.get('/categories');
 return data;
};

export const createCategory = async (categoryData) => {
 const { data } = await API.post('/categories', categoryData);
 return data;
};
