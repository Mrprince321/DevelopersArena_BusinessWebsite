import { useState, useRef } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔹 Refs
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const formRef = useRef(null);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message cannot be empty";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);

      // Auto-focus first invalid field
      if (validationErrors.name) {
        nameRef.current.focus();
      } else if (validationErrors.email) {
        emailRef.current.focus();
      } else if (validationErrors.message) {
        messageRef.current.focus();
      }

      // Shake animation
      formRef.current.classList.remove("shake");
      void formRef.current.offsetWidth;
      formRef.current.classList.add("shake");

      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSubmitted(false), 4000);
    }, 2000);
  };

  return (
    <>
      <section className="page-hero fade-in">
        <h1>Contact Us</h1>
        <p>Let’s build something amazing together 🚀</p>
      </section>

      <section className="section fade-in contact">
        {/* 🔊 Screen-reader success announcement */}
        {submitted && (
          <div
            className="success-msg slide-down"
            role="status"
            aria-live="polite"
          >
            ✅ Message sent successfully! We’ll get back to you soon.
          </div>
        )}

        <form
          ref={formRef}
          className="form glass"
          onSubmit={handleSubmit}
          noValidate
          aria-describedby="form-status"
        >
          {/* NAME */}
          <div className="floating-field">
            <input
              ref={nameRef}
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={loading}
              placeholder=" "
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            <label>Name</label>
            {errors.name && (
              <span id="name-error" className="error" aria-live="assertive">
                {errors.name}
              </span>
            )}
          </div>

          {/* EMAIL */}
          <div className="floating-field">
            <input
              ref={emailRef}
              name="email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
              placeholder=" "
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            <label>Email</label>
            {errors.email && (
              <span id="email-error" className="error" aria-live="assertive">
                {errors.email}
              </span>
            )}
          </div>

          {/* MESSAGE */}
          <div className="floating-field">
            <textarea
              ref={messageRef}
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              disabled={loading}
              placeholder=" "
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            <label>Message</label>
            {errors.message && (
              <span id="message-error" className="error" aria-live="assertive">
                {errors.message}
              </span>
            )}
          </div>

          <button
            className="btn glow"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? <span className="spinner"></span> : "Send Message"}
          </button>
        </form>
      </section>
    </>
  );
}
