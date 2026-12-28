import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Search,
  BookOpen,
  Plus,
  ArrowRight,
  FlaskConical,
  Landmark,
  Cpu,
  Heart,
  MoreHorizontal,
  Star,
  Eye,
  Bookmark,
  Clock,
  X,
  Send,
  User,
  Check,
} from "lucide-react";
import { Link } from "react-router-dom";
import { getAllBook, uploadPost } from "../redux/uploadSlice";

// Sample Book Data (Image ke mutabiq)
const initialBooks = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    rating: 4.8,
    ratingsCount: "12k",
    available: true,
    coverGradient: "from-amber-100 to-orange-200 text-amber-950",
    shortTitle: "Atomic Habits",
  },
  {
    id: 2,
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J.K. Rowling",
    category: "Fiction",
    rating: 4.7,
    ratingsCount: "8k",
    available: true,
    coverGradient: "from-amber-700 via-orange-800 to-stone-900 text-amber-200",
    shortTitle: "Harry Potter",
  },
  {
    id: 3,
    title: "Dune",
    author: "Frank Herbert",
    category: "Science Fiction",
    rating: 4.6,
    ratingsCount: "6k",
    available: true,
    coverGradient: "from-orange-600 via-amber-800 to-stone-950 text-amber-100",
    shortTitle: "DUNE",
  },
  {
    id: 4,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    rating: 4.9,
    ratingsCount: "10k",
    available: true,
    coverGradient: "from-slate-900 via-blue-950 to-black text-cyan-300",
    shortTitle: "Clean Code",
  },
];

const categories = [
  { name: "All Books", icon: BookOpen },
  { name: "Fiction", icon: BookOpen },
  { name: "Science", icon: FlaskConical },
  { name: "History", icon: Landmark },
  { name: "Technology", icon: Cpu },
  { name: "Self Help", icon: Heart },
  { name: "Others", icon: MoreHorizontal },
];

const historyItems = [
  {
    title: "Atomic Habits",
    date: "Dec 10, 2026",
    status: "Returned",
    color: "bg-amber-200 text-amber-900",
  },
  {
    title: "Dune",
    date: "Nov 25, 2026",
    status: "Returned",
    color: "bg-orange-700 text-amber-100",
  },
  {
    title: "Clean Code",
    date: "Nov 12, 2026",
    status: "Borrowed",
    color: "bg-slate-900 text-cyan-300",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All Books");
  const [searchQuery, setSearchQuery] = useState("");
  const AllBook = useSelector((state) => state.upload.books || []);
   const dispatch = useDispatch() 
   const { loading, error, success, message, books } = useSelector(
    (state) => state.upload
  );
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    imageUrl: "",
    bookUrl: "",
    fileFormat: "",
  });

 const handleAddBook = async (e) => {
  e.preventDefault();

  // 1. Basic validation (schema ke required fields)
  if (!formData.title.trim() || !formData.author.trim() || !formData.imageUrl.trim() || !formData.bookUrl.trim()) {
    alert("Book Title, Author, Image URL aur Book URL zaroori hain!");
    return;
  }

  // 2. Payload tayyar karein
  //    category khali ho to schema default "Others" bhejein
  const payload = {
    title: formData.title.trim(),
    author: formData.author.trim(),
    category: formData.category || "Others",
    imageUrl: formData.imageUrl.trim(),
    bookUrl: formData.bookUrl.trim(),
    fileFormat: formData.fileFormat || detectFormat(),
  };

  console.log("Bheja ja raha data:", payload);

  try {
   
        const result = await dispatch(uploadPost(payload));


    // 6. Success! Form reset karein
    alert("Book upload ho gayi!");
    setFormData({
      title: "",
      author: "",
      category: "",
      imageUrl: "",
      bookUrl: "",
      fileFormet: "",
    });

    // (Optional) Nayi book list mein add karni ho to:
    // setBooks((prev) => [data.book, ...prev]);
  } catch (err) {
    console.error("Fetch error:", err);
    alert("Server se connect nahi ho raha. Backend chal raha hai?");
  }
};
  
useEffect(()=>{
  dispatch(getAllBook())

},[dispatch])

  return (
    <main className="min-h-screen bg-linear-to-b from-[#0b0920] via-[#100d2b] to-[#0a081c] text-white px-6 lg:px-12 py-6 space-y-8">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-r from-[#120e36] via-[#1a1452] to-[#231a63] border border-[#31287a] p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
        {/* Left Content */}
        <div className="max-w-xl z-10 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            Your Personal <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8b5cf6] to-[#c084fc]">
              Book Library
            </span>
          </h1>
          <p className="text-slate-300 text-base lg:text-lg">
            Discover, Read and Manage your favorite books all in one place.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button className="flex items-center gap-2 bg-linear-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#8b5cf6] text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-violet-950/60 transition">
              <BookOpen className="w-4 h-4" />
              <span>Explore Books</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 border border-slate-500/60 hover:border-white text-white font-semibold px-6 py-3 rounded-xl transition bg-white/5">
              <Plus className="w-4 h-4" />
              <span>Add Book</span>
            </button>
          </div>
        </div>

        {/* Right Illustration Placeholder + Quote */}
        <div className="flex items-center gap-8 z-10">
          {/* Decorative Book Stack Visual */}
          <div className="hidden sm:flex items-end gap-3">
            <div className="w-36 h-44 rounded-xl bg-linear-to-br from-violet-200 to-indigo-100 shadow-2xl transform -rotate-6 border-4 border-indigo-200 flex items-center justify-center p-4">
              <div className="w-full h-full border border-indigo-300 rounded flex flex-col justify-between p-2 text-indigo-900 text-xs font-bold">
                <span>OPEN BOOK</span>
                <span>✦ ✦ ✦</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="w-28 h-8 rounded-md bg-linear-to-r from-orange-500 to-amber-500 shadow-md border border-orange-300" />
              <div className="w-28 h-8 rounded-md bg-linear-to-r from-blue-600 to-indigo-600 shadow-md border border-blue-400" />
              <div className="w-28 h-8 rounded-md bg-linear-to-r from-indigo-700 to-violet-700 shadow-md border border-violet-400" />
            </div>
          </div>

          <div className="text-right">
            <p className="font-serif italic text-2xl lg:text-3xl text-violet-200 leading-snug">
              Good Books <br />
              Good <span className="text-[#a78bfa]">Mood</span>
            </p>
            <svg
              className="w-36 h-4 ml-auto mt-2 text-[#8b5cf6]"
              viewBox="0 0 150 20"
              fill="none"
            >
              <path
                d="M5 15 C 50 5, 100 5, 145 12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ================= SEARCH & CATEGORY BAR ================= */}
      <section className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search books by title, author..."
            className="w-full bg-[#181438] border border-[#2f2863] rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
          />
        </div>

        <select className="w-full md:w-52 bg-[#181438] border border-[#2f2863] rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-[#8b5cf6]">
          <option>All Categories</option>
          {categories.slice(1).map((c) => (
            <option key={c.name}>{c.name}</option>
          ))}
        </select>

        <button className="w-full md:w-auto px-8 py-3 rounded-xl bg-linear-to-r from-[#6d28d9] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#8b5cf6] font-semibold text-sm shadow-lg shadow-violet-950/40 transition">
          Search
        </button>
      </section>

      {/* ================= CATEGORY PILLS ================= */}
      <section className="flex flex-wrap items-center justify-center gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const active = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-[#6d28d9] text-white shadow-md shadow-violet-950/50"
                  : "bg-[#171336] text-slate-300 hover:bg-[#221c4f] hover:text-white border border-[#2a2359]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </section>

      {/* ================= BOOK CARDS GRID ================= */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {AllBook.map((book) => (
          <div
            key={book.id}
            className="bg-[#14112e] border border-[#2a2359] rounded-2xl p-4 flex gap-4 hover:border-[#7c3aed]/60 transition group relative overflow-hidden"
          >
            {/* Cover Box */}
            <div
              className={`w-24 h-36 shrink-0 rounded-lg bg-linear-to-br ${book.coverGradient} p-2.5 flex flex-col justify-between shadow-lg`}
            >
              <span className="text-[10px] font-bold leading-tight uppercase tracking-wider">
                {book.shortTitle}
              </span>
              <span className="text-[10px] opacity-80 font-medium">
                {book.author}
              </span>
            </div>

            {/* Right Details */}
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-end -mt-1 -mr-1 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Available
                  </span>
                </div>

                <h3 className="font-bold text-white text-base leading-snug line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{book.author}</p>

                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#6d28d9]/40 text-violet-200 border border-violet-500/30">
                  {book.category}
                </span>

                <div className="flex items-center gap-1 mt-2 text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-white">{book.rating}</span>
                  <span className="text-slate-400">({book.ratingsCount})</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-3">
                <button className="flex-1 flex items-center justify-center gap-1 bg-[#6d28d9] hover:bg-[#7c3aed] text-white text-[11px] font-semibold py-1.5 px-2 rounded-lg transition">
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>
                <button onClick={() => window.open(book.bookUrl, "_blank")} className="flex bg-[#075b8c] hover:bg-[#092d63] items-center justify-center gap-1 border border-slate-6 text-slate-200 text-[11px] font-semibold py-1.5 px-2.5 rounded-lg transition">
                    Read Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ================= BOTTOM 3-COLUMN SECTION ================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 1. Featured Book Details (4 cols) */}
        <div className="lg:col-span-4 bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 flex flex-col sm:flex-row gap-5">
          <div className="w-28 h-44 shrink-0 rounded-xl bg-linear-to-br from-amber-50 to-orange-100 text-amber-950 p-3 flex flex-col justify-between shadow-xl mx-auto sm:mx-0">
            <span className="text-[10px] font-semibold uppercase">
              Tiny Changes, Remarkable Results
            </span>
            <span className="text-xl font-black leading-none">Atomic Habits</span>
            <span className="text-xs font-bold">James Clear</span>
          </div>

          <div className="flex flex-col justify-between flex-1">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-white">Atomic Habits</h2>
              <p className="flex items-center gap-1.5 text-sm text-slate-300">
                <User className="w-4 h-4 text-slate-400" />
                James Clear
              </p>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#6d28d9]/50 text-violet-200">
                  Self Help
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-white">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  4.8
                  <span className="text-xs text-slate-400 font-normal">
                    (12k ratings)
                  </span>
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed pt-1">
                An easy and proven way to build good habits and break bad ones.
                Small changes can lead to remarkable results.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button className="flex-1 flex items-center justify-center gap-1.5 bg-[#6d28d9] hover:bg-[#7c3aed] text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition">
                <Bookmark className="w-4 h-4" />
                <span>Borrow Book</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-1.5 border border-slate-600 hover:border-white text-slate-200 text-xs font-semibold py-2.5 px-4 rounded-xl transition">
                <Heart className="w-4 h-4" />
                <span>Add to Wishlist</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Borrowing History (5 cols) */}
        <div className="lg:col-span-5 bg-[#14112e] border border-[#2a2359] rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-violet-400" />
              <h3 className="text-lg font-bold text-white">Borrowing History</h3>
            </div>
            <Link 
             to="/history"
              className="flex items-center gap-1 text-xs font-medium text-violet-300 hover:text-white">
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {historyItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-[#1b1640]/70 border border-[#2c255e] rounded-xl p-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-12 rounded ${item.color} text-[8px] font-bold p-1 flex items-center justify-center text-center shadow`}
                  >
                    {item.title}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-400">{item.date}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === "Returned"
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      : "bg-[#6d28d9] text-white"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Add New Book Form (3 cols) */}
        <div className="lg:col-span-3 bg-[#14112e] border border-[#2a2359] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#6d28d9] flex items-center justify-center">
                <Plus className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-base font-bold text-white">Add New Book</h3>
            </div>
            <button className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleAddBook} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Book Title
                </label>
                <input
                  type="text"
                  placeholder="Enter book title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Author
                </label>
                <input
                  type="text"
                  placeholder="Enter author name"
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                  className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-[#8b5cf6]"
                >
                  <option value="">Select category</option>
                  {categories.slice(1).map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  placeholder="Enter image URL"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                  className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
                />
              </div>
              <div>
    <label className="block text-xs text-slate-300 mb-1">
        File Format
    </label>
    <select
        value={formData.fileFormat}
        onChange={(e) =>
            setFormData({ ...formData, fileFormat: e.target.value })
        }
        className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-[#8b5cf6]"
    >
        <option value="pdf">PDF</option>
        <option value="epub">EPUB</option>
        <option value="txt">TXT</option>
    </select>
</div>
              <div> 
              <label className="block text-xs text-slate-300 mb-1">
                  Book URL
                </label> 
                <input
                 type="url"
                 placeholder="Enter Book PDF URL"
                 value={formData.bookUrl}
                 onChange={(e) => setFormData({ ...formData, bookUrl: e.target.value })}
                  className="w-full bg-[#1b1640] border border-[#2f2863] rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#8b5cf6]"
               />
               </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-1.5 bg-[#6d28d9] hover:bg-[#7c3aed] text-white text-xs font-semibold py-2.5 rounded-xl transition shadow-md shadow-violet-950/50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Add Book</span>
              </button>
              <button
                type="button"
                className="px-5 border border-slate-600 hover:border-white text-slate-200 text-xs font-semibold py-2.5 rounded-xl transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}