
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../services/api";

const API = `${BASE_URL}/wishList`;

// Load the logged-in user's wishlist
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(API, {
        params: { userId: Number(userId) },
      });

      return response.data.map((item) => ({
        ...item.product,
        wishlistId: item.id,
      }));
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to load wishlist"
      );
    }
  }
);

// Add a product to JSON Server
export const addWishlistItem = createAsyncThunk(
  "wishlist/addWishlistItem",
  async ({ userId, product }, { getState, rejectWithValue }) => {
    try {
      const existing = getState().wishlist.items.some(
        (item) => String(item.id) === String(product.id)
      );

      if (existing) {
        return null;
      }

      const response = await axios.post(API, {
        userId: Number(userId),
        productId: product.id,
        product,
      });

      return {
        ...response.data.product,
        wishlistId: response.data.id,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to add to wishlist"
      );
    }
  }
);

// Remove a product from JSON Server
export const removeWishlistItem = createAsyncThunk(
  "wishlist/removeWishlistItem",
  async ({ productId }, { getState, rejectWithValue }) => {
    try {
      const item = getState().wishlist.items.find(
        (product) => String(product.id) === String(productId)
      );

      if (!item?.wishlistId) {
        return rejectWithValue("Wishlist item not found");
      }

      await axios.delete(`${API}/${item.wishlistId}`);

      return productId;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Unable to remove wishlist item"
      );
    }
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState: {
    items: [],
    loading: false,
    error: null,
  },

  reducers: {
    clearWishlist(state) {
      state.items = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })

      .addCase(addWishlistItem.fulfilled, (state, action) => {
        if (
          action.payload &&
          !state.items.some(
            (item) => String(item.id) === String(action.payload.id)
          )
        ) {
          state.items.push(action.payload);
        }
      })
      .addCase(addWishlistItem.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      })

      .addCase(removeWishlistItem.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => String(item.id) !== String(action.payload)
        );
      })
      .addCase(removeWishlistItem.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearWishlist } = wishlistSlice.actions;

export const selectWishlistCount = (state) =>
  state.wishlist.items.length;

export default wishlistSlice.reducer;
