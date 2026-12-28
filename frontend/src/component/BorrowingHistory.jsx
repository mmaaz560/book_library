import React from "react";
import { History, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const historyRows = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    borrowDate: "Dec 10, 2026",
    returnDate: "Dec 17, 2026",
    status: "Returned",
    cover: "from-amber-50 to-orange-100 text-amber-950",
  },
  {
    id: 2,
    title: "Dune",
    author: "Frank Herbert",
    borrowDate: "Nov 25, 2026",
    returnDate: "Dec 02, 2026",
    status: "Returned",
    cover: "from-orange-600 via-amber-800 to-stone-950 text-amber-100",
  },
  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    borrowDate: "Nov 12, 2026",
    returnDate: "Nov 19, 2026",
    status: "Returned",
    cover: "from-slate-900 via-blue-950 to-black text-cyan-300",
  },
  {
    id: 4,
    title: "Harry Potter",
    author: "J.K. Rowling",
    borrowDate: "Oct 28, 2026",
    returnDate: "Nov 04, 2026",
    status: "Returned",
    cover: "from-amber-700 via-orange-800 to-stone-900 text-amber-200",
  },
];

export default function BorrowingHistory() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0920] via-[#100d2b] to-[#0a081c] text-white px-6 lg:px-12 py-6 space-y-7">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-[#120e36] via-[#1a1452] to-[#231a63] border border-[#31287a] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-5 z-10">
          <div className="w-16 h-16 rounded-full bg-[#6d28d9]/30 border border-[#8b5cf6]/40 flex items-center justify-center shrink-0">
            <History className="w-8 h-8 text-[#a78bfa]" />
          </div>
          <div>
            <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight">
              Borrowing <br />
              <span className="text-[#8b5cf6]">History</span>
            </h1>
            <p className="text-slate-300 text-sm mt-2">
              Track your past reading activity <br />
              and borrowed books.
            </p>
          </div>
        </div>

        {/* Clock + Calendar Illustration */}
        <div className="flex items-center gap-4 z-10">
          <div className="w-28 h-28 rounded-full bg-linear-to-br from-violet-200 to-indigo-300 border-4 border-[#8b5cf6] flex items-center justify-center shadow-2xl relative">
            <div className="w-20 h-20 rounded-full border-2 border-indigo-900/30 flex items-center justify-center text-indigo-950 font-bold text-sm">
              12:00
            </div>
          </div>
          <div className="w-20 h-24 rounded-xl bg-[#2e2468] border border-[#8b5cf6]/50 flex items-center justify-center shadow-xl">
            <Calendar className="w-10 h-10 text-[#c084fc]" />
          </div>
        </div>
      </section>

      {/* History Table Card */}
      <section className="bg-[#14112e] border border-[#2a2359] rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-5 h-5 text-[#8b5cf6]" />
          <h2 className="text-lg font-bold">Your History</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2a2359] text-xs text-slate-300">
                <th className="pb-3 font-semibold">Book</th>
                <th className="pb-3 font-semibold">Author</th>
                <th className="pb-3 font-semibold">Borrow Date</th>
                <th className="pb-3 font-semibold">Return Date</th>
                <th className="pb-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#231d52] text-sm">
              {historyRows.map((row) => (
                <tr key={row.id} className="hover:bg-white/2">
                  <td className="py-3.5 flex items-center gap-3">
                    <div
                      className={`w-8 h-11 rounded bg-linear-to-br ${row.cover} text-[7px] font-bold p-1 flex items-center justify-center text-center shadow`}
                    >
                      {row.title}
                    </div>
                    <span className="font-semibold text-white">{row.title}</span>
                  </td>
                  <td className="py-3.5 text-slate-300 text-xs">{row.author}</td>
                  <td className="py-3.5 text-slate-300 text-xs">{row.borrowDate}</td>
                  <td className="py-3.5 text-slate-300 text-xs">{row.returnDate}</td>
                  <td className="py-3.5 text-right">
                    <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500 text-white">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <button className="p-1.5 rounded-lg bg-[#1c1744] text-slate-300 hover:text-white">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-7 h-7 rounded-lg bg-[#6d28d9] text-white text-xs font-bold">
            1
          </button>
          <button className="w-7 h-7 rounded-lg bg-[#1c1744] text-slate-300 text-xs font-bold hover:text-white">
            2
          </button>
          <button className="p-1.5 rounded-lg bg-[#1c1744] text-slate-300 hover:text-white">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}