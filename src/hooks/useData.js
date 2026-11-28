import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as products from "../services/productService";
import * as auth from "../services/authService";
import * as orders from "../services/orderService";

// ---------- Queries ----------
export const useProducts = (params = {}, options = {}) =>
  useQuery({
    queryKey: ["products", params],
    queryFn: () => products.getProducts(params),
    ...options,
  });

export const useProduct = (id, options = {}) =>
  useQuery({
    queryKey: ["product", id],
    queryFn: () => products.getProduct(id),
    enabled: !!id,
    retry: false,
    ...options,
  });

export const useCategories = (options = {}) =>
  useQuery({
    queryKey: ["categories"],
    queryFn: products.getCategories,
    staleTime: 600000,
    ...options,
  });

export const useBrands = (options = {}) =>
  useQuery({
    queryKey: ["brands"],
    queryFn: products.getBrands,
    staleTime: 600000,
    ...options,
  });

export const useBrand = (id, options = {}) =>
  useQuery({
    queryKey: ["brand", id],
    queryFn: () => products.getBrand(id),
    enabled: !!id,
    retry: false,
    ...options,
  });

export const useUsers = (options = {}) =>
  useQuery({
    queryKey: ["users"],
    queryFn: auth.getUsers,
    ...options,
  });

export const useUser = (id, options = {}) =>
  useQuery({
    queryKey: ["user", id],
    queryFn: () => auth.getUser(id),
    enabled: !!id,
    ...options,
  });

export const useOrders = (userId, options = {}) =>
  useQuery({
    queryKey: ["orders", userId],
    queryFn: () => orders.getOrders(userId),
    enabled: !!userId,
    ...options,
  });

export const useOrder = (id, options = {}) =>
  useQuery({
    queryKey: ["order", id],
    queryFn: () => orders.getOrder(id),
    enabled: !!id,
    retry: false,
    ...options,
  });

// ---------- Mutations ----------
export const useLogin = () => useMutation({ mutationFn: auth.loginUser });
export const useRegister = () => useMutation({ mutationFn: auth.registerUser });
export const useContact = () => useMutation({ mutationFn: products.sendContact });
export const useNewsletter = () => useMutation({ mutationFn: products.subscribeNewsletter });

export const useUpdateUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: auth.updateUser,
    onSuccess: (u) => {
      qc.invalidateQueries({ queryKey: ["user", u.id] });
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

export const useCreateOrder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: orders.createOrder,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
