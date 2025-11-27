// src/components/Sidebar.jsx
import React from "react";
import { Home, Users, FileText, UserCog } from "lucide-react";

export default function Sidebar({ setActiveView }) {
  const menuItems = [
    { name: "Dashboard", icon: <Home size={30} />, view: "dashboard" },
    { name: "Students", icon: <Users size={30} />, view: "students" },
    { name: "Advisors", icon: <UserCog size={30} />, view: "advisors" },
    { name: "Reports", icon: <FileText size={30} />, view: "reports" },
  ];

  return (
    <aside className="w-64 bg-linear-to-b from-[#111] via-[#1a1a1a] to-black p-5 flex flex-col justify-between shadow-lg">
      <div>
        <h1 className="text-2xl font-bold text-white mb-8 text-center">
          Internship Admin
        </h1>
        <nav className="space-y-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveView(item.view)}
              className="flex items-center gap-3 w-full p-3 rounded-md text-gray-300 hover:text-white 
                         bg-linear-to-r from-transparent via-transparent to-transparent 
                         hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 transition-all duration-300"
            >
              {item.icon} {item.name}
            </button>
          ))}
        </nav>
      </div>
      <p className="text-sm text-gray-500 mt-8 text-center">
        © 2025 University IMS
      </p>
    </aside>
  );
}
