import React from "react";
import "./Contact.css";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been sent!");
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="section-title">Contact Us</h2>

      <div className="contact-container">
        {/* Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <input type="tel" name="phone" placeholder="Your Phone" required />
          <textarea name="message" placeholder="Your Message" rows="4" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        {/* Quick Contact Links */}
        <div className="contact-info">
          <p><strong>Phone:</strong> +91 9561283227</p>
          <p><strong>Email:</strong> info.csckarkhel@gmail.com
</p>
          <div className="contact-buttons">
            <a href="mailto:info@csckarkhel.in" className="email-btn">Send Email</a>
            <a
              href="https://wa.me/919876543210?text=Hello%20CSC%20Karkhel"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="map-container">
        <iframe
          title="CSC Karkhel Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3788.1864296301333!2d74.4984881!3d18.2930806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc30ffec9f2fd8d%3A0x7a7486b4ba64a1d!2sCSC%20Center!5e0!3m2!1sen!2sin!4v1755280580095!5m2!1sen!2sin"
          width="100%"
          height="550px"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
