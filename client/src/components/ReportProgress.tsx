import React, { useState } from 'react';

const ReportProgress = () => {
  const statusOptions = ["Pending", "Ongoing", "Completed"];
  const [status, setStatus] = useState("");

  const updateStatus = (newStatus:string) => {
    setStatus(newStatus);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-linear-to-br from-gray-900 via-black to-gray-950 rounded-2xl shadow-2xl border border-gray-800">
      <h3 className="text-2xl font-bold mb-6 text-white text-center tracking-wide">Project Status</h3>
      <p className="text-gray-300 mb-4 text-center">Select your current project status:</p>

      <div className="flex justify-center gap-4 mb-4">
        {statusOptions.map((s) => (
          <button
            key={s}
            onClick={() => updateStatus(s)}
            className={`px-5 py-2 rounded-xl font-semibold transition-all duration-300 shadow-lg border border-gray-700 hover:scale-105 text-white ${
              status === s
                ? "bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500"
                : "bg-gray-800 hover:bg-gray-700"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <p className="text-gray-400 text-center">
        Current Status: <span className="font-semibold text-white">{status || 'Not Selected'}</span>
      </p>
    </div>
  );
};

export default ReportProgress;