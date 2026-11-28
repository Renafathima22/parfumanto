import { CheckCircle, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { useContact } from "../hooks/useData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const { mutate, isPending, error: apiError } = useContact();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = "Please enter your full name.";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) {
      errs.subject = "Please select or provide a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters long.";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    mutate(
      {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm({ name: "", email: "", subject: "", message: "" });
        },
      }
    );
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in Touch"
        text="Whether seeking olfactory guidance, assistance with an order, or bespoke recommendations, our fragrance concierges are at your service."
      />

      <div className="container-luxe py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Details */}
          <div>
            <p className="eyebrow">Client Care</p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">
              We are here to assist you
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-burgundy/75">
              Every query is attended to with precision and discretion. Please visit our boutique or connect with our fragrance consultants through any of the channels below.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg">Parfumanto Boutique</h3>
                  <p className="mt-1 text-sm text-burgundy/70">
                    450 Madison Avenue, 8th Floor<br />
                    New York, NY 10022
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg">Concierge Email</h3>
                  <a
                    href="mailto:concierge@parfumanto.com"
                    className="mt-1 block text-sm text-burgundy/70 hover:text-gold"
                  >
                    concierge@parfumanto.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg">Client Services</h3>
                  <p className="mt-1 text-sm text-burgundy/70">
                    +1 (800) 845-6731
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-burgundy">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg">Hours of Operation</h3>
                  <p className="mt-1 text-sm text-burgundy/70">
                    Monday – Friday: 9:00 AM – 6:00 PM EST<br />
                    Saturday: 10:00 AM – 5:00 PM EST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-beige bg-white/50 p-8 md:p-10">
            <h3 className="font-serif text-2xl">Send a Message</h3>
            <p className="mt-1 text-sm text-burgundy/60">
              Fill out the form below and we will respond within 24 hours.
            </p>

            {submitted ? (
              <div className="mt-8 border border-gold/40 bg-cream/80 p-8 text-center">
                <CheckCircle size={36} className="mx-auto text-gold" />
                <h4 className="mt-4 font-serif text-2xl">Message Received</h4>
                <p className="mt-2 text-sm text-burgundy/80">
                  Thank you for reaching out. A fragrance concierge has received your note and will get back to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-6"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div>
                  <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Élise Moreau"
                    className="input-luxe"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-800">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="elise@example.com"
                    className="input-luxe"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-800">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Fragrance inquiry, order query, etc."
                    className="input-luxe"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-800">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How may we assist you?"
                    className="input-luxe resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-800">{errors.message}</p>
                  )}
                </div>

                {apiError && (
                  <p className="text-sm text-red-800">{apiError.message}</p>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="btn-solid w-full"
                >
                  {isPending ? "Sending Message..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
