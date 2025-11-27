import React, { useState } from "react";

function GeneralInfo() {
  const [generalUpdate, setGeneralUpdate] = useState("");

  // Dummy recent general updates
  const [generalUpdates, setGeneralUpdates] = useState([
    "Orientation session held on Monday.",
    "Weekly report submission due this Friday.",
    "Meeting scheduled with company supervisors tomorrow.",
    "Reminder: Internship evaluation forms must be filled.",
    "System maintenance will occur tonight at 8 PM.",
  ]);

  const addGeneralUpdate = () => {
    if (!generalUpdate.trim()) return;
    setGeneralUpdates([generalUpdate, ...generalUpdates]);
    setGeneralUpdate("");
  };

  return (
    <div className="bg-linear-to-br from-gray-900 via-black to-gray-950 p-8 rounded-2xl shadow-2xl border border-gray-800">
      <h3 className="text-2xl font-bold mb-6 text-white tracking-wide">General Updates</h3>

      <div className="max-h-64 overflow-y-auto bg-gray-900/40 p-4 rounded-xl border border-gray-800 shadow-inner">
        <ul className="text-gray-300 space-y-3">
          {generalUpdates.map((u, idx) => (
            <li key={idx} className="bg-gray-800/60 p-3 rounded-lg border border-gray-700 hover:bg-gray-800 transition">{u}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex gap-3">
        <input
          type="text"
          value={generalUpdate}
          onChange={(e) => setGeneralUpdate(e.target.value)}
          placeholder="Write something..."
          className="flex-1 p-3 rounded-xl bg-gray-900 text-white border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all"
        />

        <button
          onClick={addGeneralUpdate}
          className="px-5 py-3 bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default GeneralInfo;
