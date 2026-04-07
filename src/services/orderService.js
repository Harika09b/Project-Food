import api from "./api";

export const placeOrder = async (restaurantId, items, totalAmount) => {
  const { data } = await api.post("/orders", { restaurantId, items, totalAmount });
  return data;
};

export const getMyOrders = async () => {
  const { data } = await api.get("/orders/my");
  return data;
};

export const getOrderById = async (id) => {
  const { data } = await api.get(`/orders/${id}`);
  return data;
};