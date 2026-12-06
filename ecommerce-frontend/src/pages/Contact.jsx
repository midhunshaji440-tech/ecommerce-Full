import { useState } from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${form.subject}] Message from ${form.name}`,
    );
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`,
    );
    window.location.href = `mailto:hello@serein.store?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return (
    <div className="contact-layout">
      <div className="contact-copy">
        <p className="eyebrow light-eyebrow">WE’RE HERE TO HELP</p>
        <h1>
          Let’s start
          <br />a <em>conversation.</em>
        </h1>
        <p>
          Questions about an order, a product, or just want to say hello? We’d
          love to hear from you.
        </p>
        <div className="contact-details">
          <span>EMAIL</span>
          <a href="mailto:hello@serein.store">hello@serein.store</a>
          <span>RESPONSE TIME</span>
          <p>Usually within one business day</p>
        </div>
      </div>
      <div className="contact-form-wrap">
        {sent ? (
          <div className="success-message">
            <FiCheck />
            <h2>Your email app is opening.</h2>
            <p>Send the prepared message to get in touch with us.</p>
            <button
              className="text-link link-button"
              onClick={() => setSent(false)}
            >
              Write another message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <p className="eyebrow">SEND US A NOTE</p>
            <h2>How can we help?</h2>
            <label>
              Your name
              <input
                name="name"
                required
                value={form.name}
                onChange={change}
                placeholder="Name"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                required
                type="email"
                value={form.email}
                onChange={change}
                placeholder="you@example.com"
              />
            </label>
            <label>
              What’s this about?
              <select
                name="subject"
                required
                value={form.subject}
                onChange={change}
              >
                <option value="" disabled>
                  Choose a topic
                </option>
                <option>Order enquiry</option>
                <option>Product question</option>
                <option>Returns and exchanges</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              Your message
              <textarea
                name="message"
                required
                rows="4"
                value={form.message}
                onChange={change}
                placeholder="Tell us a little more…"
              />
            </label>
            <button className="button button-dark">
              Send message <FiArrowRight />
            </button>
            <p className="form-disclaimer">
              Your email app will open with your message ready to send.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
