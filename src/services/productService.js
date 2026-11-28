import api from "./api";

const clean = (params) =>
  Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== "" && v != null)
  );

export const getProducts = async (params = {}) => {
  const { _limit, ...filters } = clean(params);
  const { data } = await api.get("/products", { params: filters });
  const products = data.filter((product) => !product.deletedAt);
  return _limit == null ? products : products.slice(0, Number(_limit));
};

export const getProduct = async (id) => {
  const { data } = await api.get(`/products/${id}`);
  if (data.deletedAt) {
    throw new Error("This product is no longer available.");
  }
  return data;
};

export const getCategories = () =>
  api.get("/categories").then((r) => r.data);

export const getBrands = () =>
  api.get("/brands").then((r) => r.data);

export const getBrand = (id) =>
  api.get(`/brands/${id}`).then((r) => r.data);

export const sendContact = (data) =>
  api.post("/contacts", {
    ...data,
    createdAt: new Date().toISOString(),
  }).then((r) => r.data);

export const subscribeNewsletter = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();
  const { data } = await api.get("/newsletter", { params: { email: normalizedEmail } });
  if (data.length > 0) {
    throw new Error("This email is already subscribed.");
  }
  return api
    .post("/newsletter", {
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
    })
    .then((r) => r.data);
};
