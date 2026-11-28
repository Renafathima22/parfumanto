import api from "./api";

export const createOrder = (order) =>
  api
    .post("/orders", {
      ...order,
      status: "Processing",
      date: new Date().toISOString(),
    })
    .then((r) => r.data);

export const getOrders = (userId) =>
  api
    .get("/orders", {
      params: { userId, _sort: "id", _order: "desc" },
    })
    .then((r) => r.data);

export const getOrder = (id) =>
  api.get(`/orders/${id}`).then((r) => r.data);
