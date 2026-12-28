import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home, BookOpen, History, Info, Mail, Bell, ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "My Books", path: "/my-books", icon: BookOpen },
    { name: "History", path: "/history", icon: History },
    { name: "About", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Mail },
  ];

  return (
    <header className="w-full bg-[#0d0b24]/90 backdrop-blur-md border-b border-[#2a2454] px-6 lg:px-12 py-3.5 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <div onClick={() => navigate("/")} className="flex items-center gap-2.5 cursor-pointer">
        <div className="w-8 h-8 rounded-lg bg-linear-to-br from-[#8b5cf6] to-[#5b21b6] flex items-center justify-center shadow-lg shadow-violet-900/40">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">
          Book<span className="text-[#8b5cf6]">Library</span>
        </span>
      </div>

      {/* Links */}
      <nav className="hidden md:flex items-center gap-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <button
              key={link.name}
              onClick={() => navigate(link.path)}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                isActive
                  ? "bg-[#6d28d9] text-white shadow-md shadow-violet-900/50"
                  : "text-slate-300 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{link.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="relative p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/5">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 text-[9px] font-bold text-white rounded-full flex items-center justify-center">
            2
          </span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"
            alt="Muhammad Maaz"
            className="w-8 h-8 rounded-full object-cover border-2 border-[#6d28d9]"
          />
          <div className="hidden sm:flex items-center gap-1 text-xs font-medium text-slate-200">
            <span>Muhammad Maaz</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>
    </header>
  );
}