// src/components/ContactTab.js
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  CheckCircle,
  Instagram,
  Send,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser";

import { contactInfo } from "../data/resumeData";

const ContactTab = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ================= EMAILJS SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setForm({ name: "", email: "", message: "" });
      setIsSuccess(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 pt-2 md:pb-8 bg-transparent"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
          Let's Connect
        </h2>
        <p className="text-slate-400 mt-3 text-base sm:text-lg max-w-2xl mx-auto">
          Open to collaborations, freelance opportunities, or just a good tech
          conversation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {/* LEFT — Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="
            space-y-5 p-5 sm:p-6
            bg-black/20 backdrop-blur-xl
            border border-white/8 rounded-2xl
            shadow-lg shadow-black/25
          "
        >
          <h2 className="text-xl font-bold text-white tracking-tight">
            Get in Touch
          </h2>

          <div className="space-y-4">
            {/* Email */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-950/40 rounded-lg border border-indigo-500/20">
                <Mail className="text-indigo-400" size={20} />
              </div>
              <div>
                <p className="text-slate-400 text-xs">Email</p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-indigo-300 hover:text-indigo-200 font-medium text-sm transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-950/40 rounded-lg border border-purple-500/20">
                <Phone className="text-purple-400" size={20} />
              </div>
              <div>
                <p className="text-slate-400 text-xs">Phone</p>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-purple-300 hover:text-purple-200 font-medium text-sm transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-cyan-950/40 rounded-lg border border-cyan-500/20">
                <MapPin className="text-cyan-400" size={20} />
              </div>
              <div>
                <p className="text-slate-400 text-xs">Location</p>
                <span className="text-slate-200 font-medium text-sm">
                  {contactInfo.location}
                </span>
              </div>
            </div>
          </div>

          <hr className="border-white/10 my-4" />

          {/* Social Links */}
          <div className="flex gap-4 justify-center sm:justify-start">
            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={contactInfo.linkedin}
              target="_blank"
              className="p-3 bg-white/5 hover:bg-indigo-950/60 rounded-lg border border-white/10 transition-all"
            >
              <Linkedin className="text-indigo-400" size={20} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={contactInfo.github}
              target="_blank"
              className="p-3 bg-white/5 hover:bg-gray-800/60 rounded-lg border border-white/10 transition-all"
            >
              <Github className="text-slate-200" size={20} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={contactInfo.instagram}
              target="_blank"
              className="p-3 bg-white/5 hover:bg-pink-950/60 rounded-lg border border-white/10 transition-all"
            >
              <Instagram className="text-pink-400" size={20} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={contactInfo.whatsapp}
              target="_blank"
              className="p-3 bg-white/5 hover:bg-green-950/60 rounded-lg border border-white/10 transition-all"
            >
              <FaWhatsapp className="text-green-400" size={20} />
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT — Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          onSubmit={handleSubmit}
          className="
            space-y-4 p-5 sm:p-6
            bg-black/20 backdrop-blur-xl
            border border-white/8 rounded-2xl
            shadow-lg shadow-black/25
          "
        >
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">
              Your Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="
                w-full p-3 rounded-lg bg-white/5 border border-white/10
                text-white placeholder-slate-400
                focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20
                outline-none transition-all text-sm
              "
              placeholder="Tanish Jain"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">
              Your Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="
                w-full p-3 rounded-lg bg-white/5 border border-white/10
                text-white placeholder-slate-400
                focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20
                outline-none transition-all text-sm
              "
              placeholder="tanish@example.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              className="
                w-full p-3 rounded-lg bg-white/5 border border-white/10
                text-white placeholder-slate-400
                focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20
                outline-none transition-all resize-none text-sm
              "
              placeholder="Hi Tanish, I'd like to discuss..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="
              w-full py-3 rounded-lg font-semibold text-white text-sm
              bg-gradient-to-r from-indigo-600 to-purple-600
              hover:from-indigo-500 hover:to-purple-500
              disabled:opacity-60 disabled:cursor-not-allowed
              shadow-md shadow-indigo-900/30
              transition-all duration-300 flex items-center justify-center gap-2
              border border-indigo-400/30
            "
          >
            {isSubmitting ? "Sending..." : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </button>

          {isSuccess && (
             <motion.p
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-green-400 text-sm text-center mt-3 flex items-center justify-center gap-2"
  >
    <CheckCircle size={16} />
    Message sent successfully. I’ll get back to you soon!
  </motion.p>
          )}
        </motion.form>
      </div>
    </motion.div>
  );
};

export default ContactTab;
