import API from './axios';

export const createOrder = async (orderData) => {
 const { data } = await API.post('/orders', orderData);
 return data;
};

export const getOrderDetails = async (id) => {
 const { data } = await API.get(`/orders/${id}`);
 return data;
};

export const payOrder = async (id, paymentResult) => {
 const { data } = await API.put(`/orders/${id}/pay`, paymentResult);
 return data;
};

export const getMyOrders = async () => {
 const { data } = await API.get('/orders/myorders');
 return data;
};

export const getOrders = async () => {
 const { data } = await API.get('/orders');
 return data;
};
