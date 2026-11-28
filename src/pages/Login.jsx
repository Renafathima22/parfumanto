
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";

import { useLogin } from "../hooks/useData";
import { login } from "../redux/authSlice";

export default function Login() {
  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useSelector((state) => state.auth);

  const { mutate, isPending, error } = useLogin();

  const from = location.state?.from?.pathname || "/";

  // Prevent admin from being redirected to customer pages
  const customerDestination = from.startsWith("/admin") ? "/" : from;

  // Already logged in
  if (auth.isAuthenticated) {
    const destination =
      auth.user?.role === "admin" ? "/admin" : customerDestination;

    return <Navigate to={destination} replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const identifier = form.identifier.trim();

    const errs = {};

    if (!identifier) {
      errs.identifier = "Enter your email address or Admin ID.";
    } else if (
      identifier.includes("@") &&
      !/^\S+@\S+\.\S+$/.test(identifier)
    ) {
      errs.identifier = "Please enter a valid email address.";
    }

    if (!form.password) {
      errs.password = "Please enter your password.";
    }

    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    mutate(
      {
        identifier,
        password: form.password,
      },
      {
        onSuccess: (user) => {
          dispatch(login(user));

          let destination = customerDestination;

          if (user.role === "admin") {
            destination = from.startsWith("/admin") ? from : "/admin";
          }

          navigate(destination, { replace: true });
        },
      }
    );
  };

  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <p className="eyebrow text-center">Welcome back</p>

      <h1 className="mt-2 text-center text-4xl">
        Login
      </h1>

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Email or Admin ID
          </label>

          <input
            type="text"
            name="identifier"
            placeholder="Email or Admin ID"
            value={form.identifier}
            onChange={handleChange}
            className="input-luxe"
          />

          {errors.identifier && (
            <p className="mt-1 text-xs text-red-800">
              {errors.identifier}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input-luxe"
          />

          {errors.password && (
            <p className="mt-1 text-xs text-red-800">
              {errors.password}
            </p>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-800">
            {error.message || "Invalid email or password."}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="btn-solid w-full disabled:opacity-60"
        >
          {isPending ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-burgundy">
        Don't have an account?{" "}
        <Link
          to="/register"
          state={location.state}
          className="font-semibold underline hover:text-gold"
        >
          Create Account
        </Link>
      </p>

      <p className="mt-4 text-center text-xs text-burgundy/50">
        Customer: demo@parfumanto.com / demo1234
        <br />
        Admin: ID 1 / admin123
      </p>
    </div>
  );
}
