import React from "react";
import {
  Users,
  Star,
  Gem,
  CheckCircle2,
  BookOpen,
  UserCheck,
  Zap,
} from "lucide-react";

const points = [
  "Wide Collection of Books",
  "Easy Book Management",
  "Reading History & Progress",
  "Modern & User-Friendly Design",
  "Always Here for You",
];

const stats = [
  { icon: BookOpen, value: "10K+", label: "Books Available" },
  { icon: UserCheck, value: "50K+", label: "Happy Readers" },
  { icon: Star, value: "4.8/5", label: "User Rating" },
  { icon: Zap, value: "24/7", label: "Access Anytime" },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0920] via-[#100d2b] to-[#0a081c] text-white px-6 lg:px-12 py-6 space-y-7">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#120e36] via-[#1a1452] to-[#231a63] border border-[#31287a] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#6d28d9]/30 border border-[#8b5cf6]/40 flex items-center justify-center shrink-0">
            <Users className="w-8 h-8 text-[#a78bfa]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold">
              About <span className="text-[#8b5cf6]">Us</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              A modern digital library for <br />
              every book lover.
            </p>
          </div>
        </div>

        {/* Glowing Open Book Illustration */}
        <div className="z-10 flex items-center justify-center">
          <div className="w-48 h-28 rounded-2xl bg-linear-to-b from-[#8b5cf6]/40 via-[#6d28d9]/30 to-transparent border border-[#a78bfa]/50 flex items-center justify-center shadow-2xl">
            <BookOpen className="w-16 h-16 text-[#e9d5ff] drop-shadow-[0_0_15px_rgba(167,139,250,0.8)]" />
          </div>
        </div>
      </section>

      {/* Mission & Why Choose Us */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Our Mission */}
        <div className="bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
            <h2 className="text-lg font-bold">Our Mission</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            At BookLibrary, we aim to provide easy access to books, promote
            reading, and create a knowledgeable community. Our platform helps
            students, learners, and book lovers discover, read, and manage their
            favorite books anytime, everywhere.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 flex items-center justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <Gem className="w-5 h-5 text-[#a78bfa]" />
              <h2 className="text-lg font-bold">Why Choose Us?</h2>
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              {points.map((point, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8b5cf6] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reader Illustration Box */}
          <div className="hidden sm:flex w-32 h-36 rounded-xl bg-linear-to-br from-[#6d28d9]/30 to-[#2e2468] border border-[#8b5cf6]/30 items-center justify-center shrink-0">
            <BookOpen className="w-12 h-12 text-[#c084fc]" />
          </div>
        </div>
      </section>

      {/* Bottom Stats Strip */}
      <section className="rounded-2xl bg-linear-to-r from-[#5b21b6] via-[#6d28d9] to-[#7c3aed] border border-[#a78bfa]/40 p-5 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-center gap-3 py-2 lg:py-0"
            >
              <Icon className="w-6 h-6 text-amber-300 shrink-0" />
              <div>
                <p className="text-lg font-extrabold leading-none">{s.value}</p>
                <p className="text-[11px] text-violet-100 mt-1">{s.label}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}