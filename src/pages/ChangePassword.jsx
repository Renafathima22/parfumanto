
// import {
//   CheckCircle,
//   Eye,
//   EyeOff,
//   LockKeyhole,
// } from "lucide-react";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import {
//   changePassword,
//   resetPasswordStatus,
// } from "../../redux/slices/passwordSlice";

// // Reusable password input
// function PasswordField({
//   label,
//   name,
//   placeholder,
//   value,
//   visible,
//   toggle,
//   handleChange,
// }) {
//   return (
//     <div className="mb-6">
//       <label className="block mb-2 text-xs tracking-[2px] uppercase text-[#633c32]">
//         {label}
//       </label>

//       <div className="flex items-center border border-[#d9c3b1] bg-white/60 focus-within:border-[#35120e] transition">
//         <LockKeyhole
//           size={18}
//           className="ml-4 text-[#75594d] shrink-0"
//         />

//         <input
//           type={visible ? "text" : "password"}
//           name={name}
//           value={value}
//           onChange={handleChange}
//           placeholder={placeholder}
//           autoComplete="off"
//           className="w-full bg-transparent px-4 py-4 outline-none text-sm text-[#35120e] placeholder:text-[#b49a89]"
//         />

//         <button
//           type="button"
//           onClick={toggle}
//           className="px-4 text-[#75594d] hover:text-[#35120e] transition"
//           aria-label={visible ? "Hide password" : "Show password"}
//         >
//           {visible ? <Eye size={18} /> : <EyeOff size={18} />}
//         </button>
//       </div>
//     </div>
//   );
// }

// function ChangePassword() {
//   const dispatch = useDispatch();

//   const { user } = useSelector((state) => state.auth);

//   const { loading, error, success } = useSelector(
//     (state) => state.password
//   );

//   const [formData, setFormData] = useState({
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [showPassword, setShowPassword] = useState({
//     current: false,
//     new: false,
//     confirm: false,
//   });

//   const [validationError, setValidationError] = useState("");

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setValidationError("");

//     dispatch(resetPasswordStatus());
//   };

//   // Show / hide password
//   const togglePassword = (field) => {
//     setShowPassword((prev) => ({
//       ...prev,
//       [field]: !prev[field],
//     }));
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setValidationError("");
//     dispatch(resetPasswordStatus());

//     // Check empty fields
//     if (
//       !formData.currentPassword ||
//       !formData.newPassword ||
//       !formData.confirmPassword
//     ) {
//       setValidationError("Please fill all fields");
//       return;
//     }

//     // Check password length
//     if (formData.newPassword.length < 8) {
//       setValidationError(
//         "New password must contain at least 8 characters"
//       );
//       return;
//     }

//     // Check password match
//     if (formData.newPassword !== formData.confirmPassword) {
//       setValidationError("New passwords do not match");
//       return;
//     }

//     // Check same password
//     if (formData.currentPassword === formData.newPassword) {
//       setValidationError(
//         "New password must be different from current password"
//       );
//       return;
//     }

//     // Check logged-in user
//     if (!user?.id) {
//       setValidationError("Please login to change your password");
//       return;
//     }

//     try {
//       await dispatch(
//         changePassword({
//           userId: user.id,
//           currentPassword: formData.currentPassword,
//           newPassword: formData.newPassword,
//         })
//       ).unwrap();

//       // Clear fields after success
//       setFormData({
//         currentPassword: "",
//         newPassword: "",
//         confirmPassword: "",
//       });
//     } catch (err) {
//       // Redux handles API error
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#faf5ef] px-4 py-12 md:px-8">

//       {/* Heading */}
//       <div className="max-w-6xl mx-auto mb-8">
//         <p className="text-xs tracking-[3px] text-[#a78976] mb-3">
//           MY ACCOUNT
//         </p>

//         <h1 className="text-3xl md:text-4xl font-serif text-[#35120e]">
//           Change Password
//         </h1>
//       </div>

//       {/* Account tabs */}
//       <div className="max-w-6xl mx-auto border-b border-[#ddc9b8] mb-10">
//         <div className="flex gap-6 md:gap-8 overflow-x-auto text-xs tracking-[2px] uppercase whitespace-nowrap">

//           <button
//             type="button"
//             className="pb-4 text-[#9a7664] hover:text-[#35120e]"
//           >
//             Overview
//           </button>

//           <button
//             type="button"
//             className="pb-4 text-[#9a7664] hover:text-[#35120e]"
//           >
//             Profile
//           </button>

//           <button
//             type="button"
//             className="pb-4 border-b-2 border-[#35120e] text-[#35120e] font-semibold"
//           >
//             Change Password
//           </button>

//           <button
//             type="button"
//             className="pb-4 text-[#9a7664] hover:text-[#35120e]"
//           >
//             Wishlist
//           </button>
//         </div>
//       </div>

//       {/* Form card */}
//       <div className="max-w-3xl mx-auto border border-[#ddc9b8] bg-white/40 p-6 md:p-12">

//         {/* Form title */}
//         <h2 className="text-2xl md:text-3xl font-serif text-[#35120e] mb-2">
//           Update Your Password
//         </h2>

//         <p className="text-sm text-gray-500 mb-8">
//           Keep your account secure. Choose a strong password.
//         </p>

//         <form onSubmit={handleSubmit}>

//           {/* Current password */}
//           <PasswordField
//             label="Current Password"
//             name="currentPassword"
//             placeholder="Enter your current password"
//             value={formData.currentPassword}
//             visible={showPassword.current}
//             toggle={() => togglePassword("current")}
//             handleChange={handleChange}
//           />

//           {/* New password */}
//           <PasswordField
//             label="New Password"
//             name="newPassword"
//             placeholder="Enter new password"
//             value={formData.newPassword}
//             visible={showPassword.new}
//             toggle={() => togglePassword("new")}
//             handleChange={handleChange}
//           />

//           {/* Confirm password */}
//           <PasswordField
//             label="Confirm New Password"
//             name="confirmPassword"
//             placeholder="Confirm new password"
//             value={formData.confirmPassword}
//             visible={showPassword.confirm}
//             toggle={() => togglePassword("confirm")}
//             handleChange={handleChange}
//           />

//           {/* Error message */}
//           {(validationError || error) && (
//             <div className="mb-5 border border-red-200 bg-red-50 p-3 text-sm text-red-600">
//               {validationError || error}
//             </div>
//           )}

//           {/* Success message */}
//           {success && (
//             <div className="mb-5 flex items-center gap-3 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
//               <CheckCircle size={20} className="shrink-0" />

//               <span>Password updated successfully!</span>
//             </div>
//           )}

//           {/* Submit button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full sm:w-auto bg-[#35120e] hover:bg-[#501c15] disabled:opacity-50 disabled:cursor-not-allowed text-white px-10 py-4 text-xs tracking-[2px] uppercase transition duration-300"
//           >
//             {loading ? "Updating..." : "Update Password"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default ChangePassword;
