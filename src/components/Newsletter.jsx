// import { useState } from "react";
// import { useNewsletter } from "../hooks/useData";

// export default function Newsletter() {
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const { mutate, isPending, isSuccess, error: apiError, reset } = useNewsletter();

//   const submit = (e) => {
//     e.preventDefault();
//     const trimmed = email.trim();
//     if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
//       return setError("Please enter a valid email address.");
//     }
//     setError("");
//     mutate(trimmed.toLowerCase(), {
//       onSuccess: () => {
//         setEmail("");
//       },
//     });
//   };

//   const handleChange = (e) => {
//     setEmail(e.target.value);
//     if (error) setError("");
//     if (isSuccess || apiError) reset();
//   };

//   return (
//     <section className="bg-cream py-12">
//       <div className="container-luxe grid items-center gap-8 md:grid-cols-2">
//         <div>
//           <p className="eyebrow !text-burgundy/70">Stay in touch</p>
//           <h3 className="mt-2 text-2xl md:text-3xl">
//             Be the first to know about new arrivals and exclusive offers.
//           </h3>
//         </div>
//         <form onSubmit={submit} noValidate>
//           <div className="flex flex-col gap-3 sm:flex-row">
//             <input
//               value={email}
//               onChange={handleChange}
//               type="email"
//               placeholder="Your email address"
//               className="input-luxe flex-1"
//             />
//             <button
//               disabled={isPending}
//               className="btn-solid"
//             >
//               {isPending ? "Subscribing..." : "Subscribe"}
//             </button>
//           </div>
//           {(error || apiError) && (
//             <p className="mt-2 text-xs text-red-800">
//               {error || apiError?.message}
//             </p>
//           )}
//           {isSuccess && (
//             <p className="mt-2 text-xs text-gold">
//               Thank you. You are now subscribed to our newsletter.
//             </p>
//           )}
//         </form>
//       </div>
//     </section>
//   );
// }
