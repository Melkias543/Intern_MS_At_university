"use client";
import React from "react";

const tabs = ["Dashboard", "Students", "General Updates"];

export default function AdvisorSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Advisor Panel</h1>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {tabs.map((tab) => (
            <li key={tab}>
              <button
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left px-4 py-2 rounded-md font-semibold transition-colors duration-300
                  ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                      : "hover:bg-gray-800 text-gray-300"
                  }`}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-6 border-t border-gray-800 text-gray-400 text-sm">
        Advisor Dashboard v1.0
      </div>
    </aside>
  );
}
