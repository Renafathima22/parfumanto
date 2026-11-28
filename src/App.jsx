import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

import { clearWishlist, fetchWishlist } from "./redux/wishlistSlice";
import { fetchCart, resetCart } from "./redux/cartSlice";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}


export default function App() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === "admin";
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");
  const visitedAdmin = useRef(false);

  if (isAdminPage) visitedAdmin.current = true;

  useEffect(() => {
    // Admin pages should not load or clear the user's cart/wishlist.
    if (isAdminPage) return;

    if (user?.id && !isAdmin) {
      dispatch(fetchWishlist(user.id));
      dispatch(fetchCart(user.id));
    } else {
      dispatch(clearWishlist());
      dispatch(resetCart());
    }
  }, [user?.id, isAdmin, isAdminPage, dispatch]);

  if (isAdmin && visitedAdmin.current && !isAdminPage) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className={isAdminPage ? "admin-root" : "flex min-h-screen flex-col"}>
      <ScrollToTop />
      {!isAdminPage && <Navbar />}
      <main className={isAdminPage ? "admin-main-root" : "flex-1"}>
        <AppRoutes />
      </main>
      {!isAdminPage && <Footer />}
    </div>
  );
}
