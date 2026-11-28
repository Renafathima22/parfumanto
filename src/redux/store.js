
import { configureStore } from "@reduxjs/toolkit";

import adminDataReducer from "../admin/redux/adminSlice";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";
import passwordReducer from "./passwordSlice";
import wishlistReducer from "./wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    adminData: adminDataReducer,
    password: passwordReducer,
  },
});

store.subscribe(() => {
  const { auth } = store.getState();

  try {
    if (auth.user) {
      localStorage.setItem(
        "parfumanto_user",
        JSON.stringify(auth.user)
      );
    } else {
      localStorage.removeItem("parfumanto_user");
    }
  } catch {
    // Storage unavailable
  }
});
