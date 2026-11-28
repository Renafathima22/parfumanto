import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useRegister } from "../hooks/useData";
import { login } from "../redux/authSlice";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const auth = useSelector((s) => s.auth);
  const { mutate, isPending, error: apiError } = useRegister();

  const from = location.state?.from?.pathname || "/account";
  const customerDestination = from.startsWith("/admin") ? "/" : from;

  if (auth.isAuthenticated) {
    return (
      <Navigate
        to={auth.user?.role === "admin" ? "/admin" : customerDestination}
        replace
      />
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.username.trim() || form.username.trim().length < 2) {
      errs.username = "Name must be at least 2 characters.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.password || form.password.length < 6) {
      errs.password = "Password must be at least 6 characters.";
    }
    if (form.password !== form.confirmPassword) {
      errs.confirmPassword = "Passwords do not match.";
    }
    return errs;
  };

  const submit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    mutate(
      {
        username: form.username.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      },
      {
        onSuccess: (user) => {
          dispatch(login(user));
          navigate(customerDestination, { replace: true });
        },
      }
    );
  };

  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <p className="eyebrow text-center">Join Parfumanto</p>
      <h1 className="mt-2 text-center text-4xl">Create Account</h1>

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Full Name
          </label>
          <input
            type="text"
            name="username"
            placeholder="Élise Moreau"
            value={form.username}
            onChange={handleChange}
            className="input-luxe"
          />
          {errors.username && (
            <p className="mt-1 text-xs text-red-800">{errors.username}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="elise@example.com"
            value={form.email}
            onChange={handleChange}
            className="input-luxe"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-800">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={handleChange}
            className="input-luxe"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-800">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="input-luxe"
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-800">{errors.confirmPassword}</p>
          )}
        </div>

        {apiError && (
          <p className="text-sm text-red-800">{apiError.message}</p>
        )}

        <button disabled={isPending} className="btn-solid w-full">
          {isPending ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-burgundy">
        Already have an account?{" "}
        <Link
          to="/login"
          state={location.state}
          className="font-semibold underline hover:text-gold"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
