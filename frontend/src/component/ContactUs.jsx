import React, { useState } from "react";
import { 
  FaFacebookF, 
  FaGithub, 
  FaTwitter, 
  FaYoutube, 
  FaLinkedinIn 
} from "react-icons/fa";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  MapPin,
  Phone,
  BookOpen,
} from "lucide-react";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form:", form);
  };

// ContactUs.jsx ke andar
const socialIcons = [
  FaFacebookF,
  FaGithub,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
];
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0920] via-[#100d2b] to-[#0a081c] text-white px-6 lg:px-12 py-6 space-y-7">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#120e36] via-[#1a1452] to-[#231a63] border border-[#31287a] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#6d28d9]/30 border border-[#8b5cf6]/40 flex items-center justify-center shrink-0">
            <Mail className="w-8 h-8 text-[#a78bfa]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold">
              Contact <span className="text-[#8b5cf6]">Us</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Have any questions or suggestions? <br />
              We'd love to hear from you!
            </p>
          </div>
        </div>

        {/* Envelope Illustration */}
        <div className="z-10">
          <div className="w-36 h-24 rounded-xl bg-linear-to-br from-[#a78bfa] to-[#6d28d9] border border-white/30 shadow-2xl flex items-center justify-center rotate-3">
            <Mail className="w-12 h-12 text-white" />
          </div>
        </div>
      </section>

      {/* 3-Column Contact Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Send a Message Form (4 cols) */}
        <div className="lg:col-span-4 bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
              />
            </div>

            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
              />
            </div>

            <div className="relative">
              <MessageSquare className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <textarea
                rows={3}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#6d28d9] hover:bg-[#7c3aed] text-white text-xs font-semibold py-2.5 rounded-lg transition shadow-md shadow-violet-950/50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* 2. Our Information (4 cols) */}
        <div className="lg:col-span-4 bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h2 className="text-base font-bold">Our Information</h2>

            <div className="flex items-start gap-3 text-xs text-slate-300">
              <MapPin className="w-4 h-4 text-[#8b5cf6] mt-0.5 shrink-0" />
              <span>
                123 Library Street, <br />
                Rawalpindi, Pakistan
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300">
              <Mail className="w-4 h-4 text-[#8b5cf6] shrink-0" />
              <span>support@booklibrary.com</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300">
              <Phone className="w-4 h-4 text-[#8b5cf6] shrink-0" />
              <span>+92 300 1234567</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2 border-t border-[#2a2359]">
            {socialIcons.map((Icon, idx) => (
              <button
                key={idx}
                className="w-8 h-8 rounded-lg bg-[#221c4f] hover:bg-[#6d28d9] text-slate-200 hover:text-white flex items-center justify-center transition"
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* 3. Promo Card (4 cols) */}
        <div className="lg:col-span-4 rounded-2xl bg-linear-to-br from-[#6d28d9] via-[#5b21b6] to-[#3b0764] border border-[#a78bfa]/40 p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-xl">
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-extrabold leading-snug">
            Read More <br />
            Learn More
          </h3>
          <p className="text-xs text-violet-200">With BookLibrary</p>
          <svg className="w-28 h-3 text-[#c084fc]" viewBox="0 0 120 12" fill="none">
            <path
              d="M4 8 C 40 2, 80 2, 116 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>
    </div>
  );
}