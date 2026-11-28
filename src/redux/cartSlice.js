
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../services/api";

export const FREE_SHIPPING_MIN = 50;
export const SHIPPING_FEE = 9;

const API = `${BASE_URL}/carts`;

// Fetch logged-in user's cart
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(API, {
        params: { userId: Number(userId) },
      });

      return response.data.map((item) => ({
        ...item.product,
        cartId: item.id,
        quantity: Number(item.quantity) || 1,
      }));
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load cart"
      );
    }
  }
);

// Add product or increase existing quantity
export const addCartItem = createAsyncThunk(
  "cart/addCartItem",
  async ({ userId, product, qty = 1 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(API, {
        params: {
          userId: Number(userId),
          productId: product.id,
        },
      });

      const existing = response.data[0];

      // Preserve stock = 0 instead of treating it as 99
      const stock =
        product.stock == null ? 99 : Number(product.stock);

      if (!Number.isFinite(stock) || stock <= 0) {
        return rejectWithValue("This product is out of stock");
      }

      const quantity = Math.max(1, Number(qty) || 1);

      if (existing) {
        const newQuantity = Math.min(
          Number(existing.quantity) + quantity,
          stock
        );

        const updated = await axios.patch(
          `${API}/${existing.id}`,
          { quantity: newQuantity }
        );

        return {
          ...updated.data.product,
          cartId: updated.data.id,
          quantity: Number(updated.data.quantity),
        };
      }

      const added = await axios.post(API, {
        userId: Number(userId),
        productId: product.id,
        product,
        quantity: Math.min(quantity, stock),
      });

      return {
        ...added.data.product,
        cartId: added.data.id,
        quantity: Number(added.data.quantity),
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to add product to cart"
      );
    }
  }
);

// Remove one product from cart
export const removeCartItem = createAsyncThunk(
  "cart/removeCartItem",
  async (cartId, { rejectWithValue }) => {
    try {
      await axios.delete(`${API}/${cartId}`);
      return cartId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to remove product"
      );
    }
  }
);

// Update product quantity
export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({ cartId, quantity }, { rejectWithValue }) => {
    try {
      const current = await axios.get(`${API}/${cartId}`);

      const stock =
        current.data.product?.stock == null
          ? 99
          : Number(current.data.product.stock);

      if (!Number.isFinite(stock) || stock <= 0) {
        return rejectWithValue("This product is out of stock");
      }

      const newQuantity = Math.max(
        1,
        Math.min(Number(quantity), stock)
      );

      const response = await axios.patch(`${API}/${cartId}`, {
        quantity: newQuantity,
      });

      return {
        cartId,
        quantity: Number(response.data.quantity),
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to update quantity"
      );
    }
  }
);

// Clear logged-in user's entire cart from JSON Server
export const clearCart = createAsyncThunk(
  "cart/clearCart",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(API, {
        params: { userId: Number(userId) },
      });

      await Promise.all(
        response.data.map((item) =>
          axios.delete(`${API}/${item.id}`)
        )
      );

      return true;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to clear cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    loading: false,
    error: null,
  },

  reducers: {
    // Clear Redux cart only during logout
    resetCart: (state) => {
      state.items = [];
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      // Add cart item
      .addCase(addCartItem.fulfilled, (state, action) => {
        const product = action.payload;

        const index = state.items.findIndex(
          (item) => String(item.id) === String(product.id)
        );

        if (index !== -1) {
          state.items[index] = product;
        } else {
          state.items.push(product);
        }
      })
      .addCase(addCartItem.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Remove cart item
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => String(item.cartId) !== String(action.payload)
        );
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Update quantity
      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        const item = state.items.find(
          (product) =>
            String(product.cartId) === String(action.payload.cartId)
        );

        if (item) {
          item.quantity = action.payload.quantity;
        }
      })
      .addCase(updateCartQuantity.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      // Clear entire cart from JSON Server
      .addCase(clearCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state) => {
        state.loading = false;
        state.items = [];
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

// Export reset action
export const { resetCart } = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export const calcShipping = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_MIN
    ? 0
    : SHIPPING_FEE;

export default cartSlice.reducer;
