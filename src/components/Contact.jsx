import { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);

    emailjs
      .send(
        "service_hd228rr",
        "template_metap3c",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        },
        "EGgiCAv5U_wF4O2Vm"
      )
      .then(() => {
        alert("✅ Thank you! Your message has been sent.");

        setForm({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log(error);
        alert("❌ Failed to send message.");
      });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span>CONTACT US</span>
          <h2>Get In Touch</h2>
          <p>
            Need professional movers in UAE? Send us your details and we'll get
            back to you with a free quotation.
          </p>
        </div>

        <div className="contact-wrapper">
          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-box">
              <h3>📍 Address</h3>
              <p>Dubai, United Arab Emirates</p>
            </div>

            <div className="info-box">
              <h3>📞 Phone</h3>
              <p>+971 55 897 2840</p>
            </div>

            <div className="info-box">
              <h3>📧 Email</h3>
              <p>primemoveuae999@gmail.com</p>
            </div>

            <div className="info-box">
              <h3>🕒 Working Hours</h3>
              <p>24 Hours / 7 Days</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option>Home Moving</option>
              <option>Apartment Moving</option>
              <option>Villa Moving</option>
              <option>Office Relocation</option>
              <option>Packing Services</option>
              <option>Storage Solutions</option>
            </select>

            <textarea
              rows="5"
              name="message"
              placeholder="Write Your Message"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Get Free Quote</button>
          </form>
        </div>

        {/* Google Map */}
        <div className="contact-map">
          <iframe
            title="Dubai Map"
            src="https://www.google.com/maps?q=Dubai,UAE&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;