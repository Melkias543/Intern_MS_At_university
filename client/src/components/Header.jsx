// src/components/Header.jsx
import React from "react";
import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 shadow-md">
      <h2 className="text-2xl font-semibold text-white">
        Dashboard Overview
      </h2>
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <div className="relative cursor-pointer">
          <Bell className="text-gray-300 hover:text-indigo-500 transition-colors duration-300" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-4 h-4 flex items-center justify-center rounded-full text-white">
            3
          </span>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-indigo-500 transition-colors duration-300">
          <User className="text-gray-300" />
          <span className="text-gray-300 font-medium">Admin</span>
        </div>
      </div>
    </header>
  );
}
