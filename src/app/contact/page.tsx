"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Map Section */}
      <section className="h-[40vh] md:h-[50vh] bg-gray-200 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.3456789!2d47.9456789!3d29.3456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDIwJzQ0LjQiTiA0N8KwNTYnNDQuNCJF!5e0!3m2!1sen!2skw!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Arcadia Location"
          className="grayscale"
        />
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h1 className="font-heading text-3xl md:text-4xl mb-8">Get In Touch</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-arcadia-dark focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Your email"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-arcadia-dark focus:outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Phone number"
                    className="w-full px-4 py-3 border border-gray-300 focus:border-arcadia-dark focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Your message..."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-arcadia-dark focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-arcadia-dark text-white px-8 py-4 font-medium hover:bg-opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="font-heading text-xl mb-4">Address</h2>
              <p className="text-arcadia-gray">
                Shuwaikh Industrial, Block 2, Street 28, Design District,<br />
                Kuwait. Postal Code- 13002
              </p>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h2 className="font-heading text-xl mb-4">Phone</h2>
              <p className="text-arcadia-gray">
                +965 66388893, +965 24827071
              </p>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <h2 className="font-heading text-xl mb-4">Email</h2>
              <p className="text-arcadia-gray">
                info@arcadia-kw.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
