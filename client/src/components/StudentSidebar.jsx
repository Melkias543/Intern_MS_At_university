// src/components/StudentSidebar.jsx
"use client";
import React from "react";
import { Home, FileText, Settings } from "lucide-react";

export default function StudentSidebar({ activeTab, setActiveTab }) {
// Sidebar navItems (update in StudentSidebar.jsx)
const navItems = [
  { label: "Dashboard", icon: <Home size={20} /> },
  { label: "Reports", icon: <FileText size={20} /> },
  { label: "Update Status", icon: <Settings size={20} /> },
  { label: "Register Internship", icon: <Home size={20} /> }, // new tab
];


  return (
    <aside className="w-64 min-h-screen bg-[#111] p-5 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white mb-8">Student Portal</h1>
        <nav className="space-y-3">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`flex items-center gap-3 w-full p-2 rounded-md transition-colors duration-300 ${
                activeTab === item.label
                  ? "bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                  : "text-gray-300 hover:bg-gray-800"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </div>
      <p className="text-sm text-gray-500 mt-8">© 2025 University IMS</p>
    </aside>
  );
}
