import { Route, Routes } from "react-router-dom";
import AdminRoutes from "../admin/AdminRoutes";
import ProtectedRoute from "../components/ProtectedRoute";
import About from "../pages/About";
import Account from "../pages/Account";
import BrandDetails from "../pages/BrandDetails";
import Brands from "../pages/Brands";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Orders from "../pages/Orders";
import OrderSuccess from "../pages/OrderSuccess";
import ProductDetails from "../pages/ProductDetails";
import Profile from "../pages/Profile";
import Register from "../pages/Register";
import SearchResults from "../pages/SearchResults";
import Shop from "../pages/Shop";
import Wishlist from "../pages/Wishlist";


const guard = (element) => <ProtectedRoute>{element}</ProtectedRoute>;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/shop/:category" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/brands" element={<Brands />} />
      <Route path="/brands/:id" element={<BrandDetails />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/account" element={guard(<Account />)} />
      <Route path="/account/profile" element={guard(<Profile />)} />
      <Route path="/account/orders" element={guard(<Orders />)} />
      <Route path="/checkout" element={guard(<Checkout />)} />
      <Route path="/order-success/:id" element={guard(<OrderSuccess />)} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}





