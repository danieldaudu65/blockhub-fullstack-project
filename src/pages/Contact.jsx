import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import { usePageTitle } from "../components/usePageTitle.js";
import "./Contact.css";

const EMAIL = "hello@shopeasy.ng";

function Contact() {
  usePageTitle("Contact");
  const [form, setForm] = useState({ name: "", subject: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // There is no backend yet, so this opens the visitor's own email app
  // with the message filled in. Replace it with a fetch() call later.
  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <PageHeader
        title="Contact us"
        subtitle="A question about a product, an order or a delivery? Write to us."
      />

      <section className="section">
        <div className="container contact">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Subject
              <input name="subject" value={form.subject} onChange={handleChange} required />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>
            <button type="submit" className="btn">Write email</button>
            <p className="contact-note">This opens your email app with the message ready to send.</p>
          </form>

          <div className="contact-info">
            <h2>Reach us directly</h2>
            <h3>Email</h3>
            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <h3>Location</h3>
            <p>Lagos, Nigeria</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
