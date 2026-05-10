import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaPhone, FaWhatsapp } from "react-icons/fa6";
import { FaMapMarker } from "react-icons/fa";
import { MdMarkEmailUnread } from "react-icons/md";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <div className="text-sm font-semibold text-purple-500 uppercase tracking-wider mb-2">
            Get in Touch
          </div>
          <h2 className="text-3xl md:text-4xl font-head font-bold text-primary mb-4">
            Let's Work Together
          </h2>
          <p className="text-secondary text-lg leading-relaxed">
            Have a project in mind or just want to say hello? My inbox is always
            open.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-4">
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              href="mailto:ahmed.kamal@email.com"
              className="flex items-center gap-4 p-6 bg-card border-card rounded-xl hover:border-purple-500 hover:translate-x-1 transition-all duration-300 no-underline"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-xl flex-shrink-0">
                <MdMarkEmailUnread />
              </div>
              <div>
                <div className="text-xs text-tertiary font-medium mb-1">
                  Email
                </div>
                <div className="text-primary font-medium">
                  mmohamedaali1995@gmail.com
                </div>
              </div>
            </motion.a>

            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              href="https://wa.me/201553599962"
              className="flex items-center gap-4 p-6 bg-card border-card rounded-xl hover:border-purple-500 hover:translate-x-1 transition-all duration-300 no-underline"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-xl flex-shrink-0">
                <FaWhatsapp />

              </div>
              <div> 
                <div className="text-xs text-tertiary font-medium mb-1">
                  whatsapp                </div>
                <div className="text-primary font-medium">+20 155 359 9962</div>
              </div>
            </motion.a>
               
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              href="tel:+201234567890"
              className="flex items-center gap-4 p-6 bg-card border-card rounded-xl hover:border-purple-500 hover:translate-x-1 transition-all duration-300 no-underline"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-xl flex-shrink-0">
                <FaPhone />

              </div>
              <div>
                <div className="text-xs text-tertiary font-medium mb-1">
                  Phone
                </div>
                <div className="text-primary font-medium">+20 102 220 6450</div>
              </div>
            </motion.a>


            <motion.a
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              href="https://www.linkedin.com/in/mohamed-ali-47a22619a/"
              target="_blank"
              className="flex items-center gap-4 p-6 bg-card border-card rounded-xl hover:border-purple-500 hover:translate-x-1 transition-all duration-300 no-underline"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-xl flex-shrink-0">
                <FaLinkedinIn />

              </div>
              <div>
                <div className="text-xs text-tertiary font-medium mb-1">
                  LinkedIn
                </div>
                <div className="text-primary font-medium">
                  linkedin.com/in/mohamed-ali-47a22619a
                </div>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-6 bg-card border-card rounded-xl"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/12 flex items-center justify-center text-xl flex-shrink-0">
                <FaMapMarker />
              </div>
              <div>
                <div className="text-xs text-tertiary font-medium mb-1">
                  Location
                </div>
                <div className="text-primary font-medium">
                  Menia, Egypt · Remote Friendly
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-secondary font-medium mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full bg-card border-card rounded-lg px-4 py-3 text-primary placeholder-tertiary focus:border-purple-500 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-secondary font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full bg-card border-card rounded-lg px-4 py-3 text-primary placeholder-tertiary focus:border-purple-500 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-secondary font-medium mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project…"
                required
                rows={6}
                className="w-full bg-card border-card rounded-lg px-4 py-3 text-primary placeholder-tertiary focus:border-purple-500 outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-500 text-white font-medium px-6 py-3 rounded-full hover:translate-y-[-2px] transition-transform shadow-lg shadow-purple-500/35"
            >
              Send Message →
            </button>

            {submitted && (
              <div className="flex items-center gap-2 text-green-400 bg-green-400/8 border border-green-400/20 rounded-lg px-4 py-3">
                ✓ Message sent! I'll get back to you within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
