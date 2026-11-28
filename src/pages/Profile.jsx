
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AccountNav from "../components/AccountNav";
import { useUpdateUser } from "../hooks/useData";
import { updateUserInfo } from "../redux/authSlice";
import {
  changePassword,
  resetPasswordStatus,
} from "../redux/passwordSlice";

// IMPORTANT: PasswordInput is outside Profile
// This prevents input focus from resetting when typing.
function PasswordInput({
  label,
  name,
  field,
  value,
  visible,
  onChange,
  onToggle,
  placeholder,
}) {
  return (
    <div>
      <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
          className="input-luxe pr-12"
        />

        <button
          type="button"
          onClick={onToggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-burgundy/60 hover:text-burgundy"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function Profile() {
  const user = useSelector((s) => s.auth.user);

  const {
    loading: passwordLoading,
    error: passwordError,
    success: passwordSuccess,
  } = useSelector((s) => s.password);

  const dispatch = useDispatch();

  const {
    mutate,
    isPending,
    error: apiError,
  } = useUpdateUser();

  // Profile state
  const [form, setForm] = useState({
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  // Password state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordValidation, setPasswordValidation] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  // Sync profile with logged-in user
  useEffect(() => {
    if (user) {
      setForm({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
  }, [user]);

  // Profile input handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    setSuccessMessage("");
  };

  // Profile validation
  const validate = () => {
    const errs = {};

    if (!form.username.trim() || form.username.trim().length < 2) {
      errs.username = "Name must be at least 2 characters.";
    }

    if (
      form.phone &&
      !/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())
    ) {
      errs.phone = "Enter a valid phone number.";
    }

    return errs;
  };

  // Save profile
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;
    if (!user?.id) return;

    const updatedData = {
      id: user.id,
      username: form.username.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
    };

    mutate(updatedData, {
      onSuccess: (savedUser) => {
        dispatch(updateUserInfo(savedUser));
        setSuccessMessage("Your profile has been successfully updated.");
      },
    });
  };

  // Password input handler
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordValidation("");
    setPasswordMessage("");

    dispatch(resetPasswordStatus());
  };

  // Show/hide password
  const togglePassword = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // Change password submit
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setPasswordValidation("");
    setPasswordMessage("");

    dispatch(resetPasswordStatus());

    // Empty check
    if (
      !passwordForm.currentPassword ||
      !passwordForm.newPassword ||
      !passwordForm.confirmPassword
    ) {
      setPasswordValidation("Please fill all password fields.");
      return;
    }

    // Minimum length
    if (passwordForm.newPassword.length < 8) {
      setPasswordValidation(
        "New password must contain at least 8 characters."
      );
      return;
    }

    // Password match
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordValidation("New passwords do not match.");
      return;
    }

    // New password should differ from current
    if (passwordForm.currentPassword === passwordForm.newPassword) {
      setPasswordValidation(
        "New password must be different from current password."
      );
      return;
    }

    // User check
    if (!user?.id) {
      setPasswordValidation("Please login to change your password.");
      return;
    }

    try {
      await dispatch(
        changePassword({
          userId: user.id,
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        })
      ).unwrap();

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowPasswords({
        current: false,
        new: false,
        confirm: false,
      });

      setPasswordMessage("Password updated successfully!");
    } catch (error) {
      setPasswordValidation(
        typeof error === "string"
          ? error
          : "Password update failed."
      );
    }
  };

  return (
    <div className="container-luxe py-14">
      <p className="eyebrow">My Account</p>

      <h1 className="mb-8 mt-2 text-4xl">
        Personal Profile
      </h1>

      <AccountNav />

      {/* Main Profile Card */}
      <div className="mx-auto max-w-2xl border border-beige bg-white/50 p-8 md:p-10">

        {/* Profile Heading */}
        <h2 className="font-serif text-2xl">
          Account Details
        </h2>

        <p className="mt-1 text-sm text-burgundy/60">
          Manage your personal details and default shipping address.
        </p>

        {/* Profile success message */}
        {successMessage && (
          <div className="mt-6 border border-gold/40 bg-cream/70 p-4 text-sm text-burgundy">
            {successMessage}
          </div>
        )}

        {/* Profile API error */}
        {apiError && (
          <div className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
            {apiError.message}
          </div>
        )}

        {/* Profile form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
              Full Name
            </label>

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className="input-luxe"
              placeholder="Your full name"
            />

            {errors.username && (
              <p className="mt-1 text-xs text-red-800">
                {errors.username}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              disabled
              className="input-luxe cursor-not-allowed bg-black/5 opacity-75"
            />

            <p className="mt-1 text-[11px] text-burgundy/50">
              Email address is linked to your account identity.
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+1 (555) 012-3456"
              className="input-luxe"
            />

            {errors.phone && (
              <p className="mt-1 text-xs text-red-800">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Address */}
          <div>
            <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
              Delivery Address
            </label>

            <textarea
              name="address"
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder="Street name, apartment or suite, city, postal code"
              className="input-luxe resize-none"
            />
          </div>

          {/* Save Profile */}
          <button
            type="submit"
            disabled={isPending}
            className="btn-solid disabled:opacity-50"
          >
            {isPending ? "Saving Changes..." : "Save Profile"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-10 border-t border-beige" />

        {/* Change Password Section */}
        <section>
          <h2 className="font-serif text-2xl">
            Change Password
          </h2>

          <p className="mt-1 text-sm text-burgundy/60">
            Update your password to keep your account secure.
          </p>

          {/* Password success */}
          {passwordMessage && (
            <div className="mt-6 border border-green-300 bg-green-50 p-4 text-sm text-green-800">
              {passwordMessage}
            </div>
          )}

          {/* Password errors */}
          {(passwordValidation || passwordError) && (
            <div className="mt-6 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
              {passwordValidation || passwordError}
            </div>
          )}

          {/* Password form */}
          <form
            onSubmit={handlePasswordSubmit}
            className="mt-8 space-y-6"
          >
            <PasswordInput
              label="Current Password"
              name="currentPassword"
              field="current"
              value={passwordForm.currentPassword}
              visible={showPasswords.current}
              onChange={handlePasswordChange}
              onToggle={() => togglePassword("current")}
              placeholder="Enter your current password"
            />

            <PasswordInput
              label="New Password"
              name="newPassword"
              field="new"
              value={passwordForm.newPassword}
              visible={showPasswords.new}
              onChange={handlePasswordChange}
              onToggle={() => togglePassword("new")}
              placeholder="Enter your new password"
            />

            <PasswordInput
              label="Confirm New Password"
              name="confirmPassword"
              field="confirm"
              value={passwordForm.confirmPassword}
              visible={showPasswords.confirm}
              onChange={handlePasswordChange}
              onToggle={() => togglePassword("confirm")}
              placeholder="Confirm your new password"
            />

            {/* Save Password */}
            <button
              type="submit"
              disabled={passwordLoading}
              className="btn-solid disabled:opacity-50"
            >
              {passwordLoading ? "Saving Changes..." : "Save Changes"}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
