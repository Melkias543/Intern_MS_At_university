// src/components/DashboardCard.jsx
import React from "react";

export default function DashboardCard({
  title,
  count,
  description,
  button,
  onClick,
}) {
  return (
    <div className="bg-linear-to-br from-gray-800 via-gray-900 to-black p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-3xl font-bold text-white mb-2">{count}</p>
      <p className="text-sm text-gray-400 mb-4">{description}</p>
      <button
        onClick={onClick}
        className="bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-4 py-2 rounded-md hover:opacity-90 transition-all duration-300"
      >
        {button}
      </button>
    </div>
  );
}
