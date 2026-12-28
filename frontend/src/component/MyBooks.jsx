import React, { useState } from "react";
import { BookOpen, Play, Trash2, Star } from "lucide-react";

const myBooksData = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    rating: "4.8",
    count: "12k",
    coverBg: "from-amber-50 to-orange-100 text-amber-950",
    coverTitle: "Atomic Habits",
  },
  {
    id: 2,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    rating: "4.7",
    count: "8k",
    coverBg: "from-amber-700 via-orange-800 to-stone-900 text-amber-200",
    coverTitle: "Harry Potter",
  },
  {
    id: 3,
    title: "Dune",
    author: "Frank Herbert",
    rating: "4.6",
    count: "6k",
    coverBg: "from-orange-600 via-amber-800 to-stone-950 text-amber-100",
    coverTitle: "DUNE",
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    rating: "4.9",
    count: "10k",
    coverBg: "from-slate-900 via-blue-950 to-black text-cyan-300",
    coverTitle: "Clean Code",
  },
];

const tabs = [
  { label: "All Books", count: 12 },
  { label: "Currently Reading", count: 3 },
  { label: "Completed", count: 7 },
  { label: "Wish List", count: 2 },
];

export default function MyBooks() {
  const [activeTab, setActiveTab] = useState("All Books");

  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0920] via-[#100d2b] to-[#0a081c] text-white px-6 lg:px-12 py-6 space-y-7">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#120e36] via-[#1a1452] to-[#231a63] border border-[#31287a] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 z-10">
          <div className="w-16 h-16 rounded-2xl bg-[#6d28d9]/30 border border-[#8b5cf6]/40 flex items-center justify-center shrink-0">
            <BookOpen className="w-9 h-9 text-[#a78bfa]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold">
              My <span className="text-[#8b5cf6]">Books</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Your personal collection of books. <br />
              Manage and read your books easily.
            </p>
          </div>
        </div>

        {/* Book Stack Illustration */}
        <div className="flex items-center gap-2 z-10">
          <div className="w-48 h-36 relative flex flex-col items-center justify-end">
            <div className="w-36 h-8 rounded-lg bg-linear-to-r from-[#5b21b6] to-[#7c3aed] shadow-lg -rotate-3 border border-violet-400/40" />
            <div className="w-40 h-8 rounded-lg bg-linear-to-r from-orange-500 to-amber-600 shadow-lg rotate-2 -mt-2 border border-amber-300/40" />
            <div className="w-44 h-9 rounded-lg bg-linear-to-r from-blue-600 to-indigo-700 shadow-xl -rotate-1 -mt-2 border border-blue-300/40" />
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-[#14112e] border border-[#2a2359] p-1.5 rounded-xl w-fit">
        {tabs.map((tab) => {
          const active = activeTab === tab.label;
          return (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition ${
                active
                  ? "bg-[#6d28d9] text-white shadow"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  active ? "bg-white/20" : "bg-[#221c4f] text-slate-300"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Books Grid (2 Columns) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myBooksData.map((book) => (
          <div
            key={book.id}
            className="bg-[#14112e] border border-[#2a2359] hover:border-[#7c3aed]/60 rounded-2xl p-4 flex gap-4 transition"
          >
            {/* Book Cover */}
            <div
              className={`w-24 h-36 shrink-0 rounded-lg bg-linear-to-br ${book.coverBg} p-3 flex flex-col justify-between shadow-lg`}
            >
              <span className="text-[10px] font-bold uppercase leading-tight">
                {book.coverTitle}
              </span>
              <span className="text-[10px] font-medium opacity-80">
                {book.author}
              </span>
            </div>

            {/* Info & Actions */}
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h3 className="font-bold text-base text-white leading-snug">
                  {book.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{book.author}</p>

                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500 text-white">
                  In Library
                </span>

                <div className="flex items-center gap-1 mt-2 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-white">{book.rating}</span>
                  <span className="text-slate-400">({book.count})</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-3">
                <button className="flex items-center gap-1.5 bg-[#6d28d9] hover:bg-[#7c3aed] text-white text-xs font-semibold px-4 py-2 rounded-lg transition">
                  <Play className="w-3 h-3 fill-white" />
                  <span>Read Now</span>
                </button>
                <button className="flex items-center gap-1.5 border border-slate-600 hover:border-white text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition">
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}