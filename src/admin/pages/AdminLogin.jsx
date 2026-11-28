import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function AdminLogin() {
  const location = useLocation();
  const auth = useSelector((state) => state.auth);

  if (auth.isAuthenticated) {
    return <Navigate to={auth.user?.role === "admin" ? "/admin" : "/"} replace />;
  }

  return (
    <Navigate
      to="/login"
      replace
      state={{ from: location.state?.from || { pathname: "/admin" } }}
    />
  );
}
