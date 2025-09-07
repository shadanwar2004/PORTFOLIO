import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you, your response has been recorded!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        Let&apos;s <span className="highlight">Connect</span>
      </h2>

      <div className="contact-grid">
        <div className="contact-info">
          <h4>Get In Touch</h4>
          <p>
            Hi, I'm always open to discussing new projects, creative ideas, or
            opportunities to collaborate. Feel free to reach out!
          </p>
          <p><strong>Email:</strong> shadanwar2004@gmail.com</p>
          <p><strong>Phone:</strong> +91 6287XXXXXX</p>
          <p><strong>Location:</strong> Available Worldwide</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
            />
          </label>
          <button type="submit" className="btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}
