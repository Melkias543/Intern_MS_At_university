"use client"; // Needed for useState

import React, { useState } from "react";

const SpecialReport = () => {
  const [challenge, setChallenge] = useState("");
  const [submittedChallenges, setSubmittedChallenges] = useState<string[]>([]);

  const submitChallenge = () => {
    if (!challenge.trim()) return;
    setSubmittedChallenges([challenge, ...submittedChallenges]);
    setChallenge("");
  };

  // Dummy advisor reports
  const advisorReports = [
    "Project milestone 1 completed ✅",
    "Client feedback: Needs UI improvements",
    "Weekly meeting scheduled every Monday",
  ];

  return (
 <div className="max-w-xl mx-auto p-8 bg-gradient-to-br from-gray-900 via-black to-gray-950 rounded-3xl shadow-2xl border border-gray-800 backdrop-blur-xl">
  <h3 className="text-3xl font-extrabold mb-8 text-white text-center tracking-wide drop-shadow">
    📄 Advisor Reports
  </h3>

  {/* Reports List */}
  <div className="text-gray-300 mb-8">
    <ul className="list-none space-y-3">
      {advisorReports.map((report, idx) => (
        <li
          key={idx}
          className="p-4 rounded-xl bg-gray-800/40 border border-gray-700 shadow hover:bg-gray-800/60 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
        >
          <span className="font-medium">{report}</span>
        </li>
      ))}
    </ul>
  </div>

  {/* Divider */}
  <div className="h-px bg-gray-700/50 mb-8"></div>

  {/* Challenge Input */}
  <div className="mb-6">
    <p className="text-gray-200 mb-3 font-semibold flex items-center gap-2">
      🚨 Report a Challenge:
    </p>

    <div className="flex gap-3">
      <input
        type="text"
        value={challenge}
        onChange={(e) => setChallenge(e.target.value)}
        placeholder="Describe your challenge..."
        className="flex-1 p-4 rounded-xl bg-gray-900/60 text-white border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all shadow-inner placeholder-gray-500"
      />
      <button
        onClick={submitChallenge}
        className="px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-indigo-500/40 hover:scale-105 transition-transform relative overflow-hidden"
      >
        <span className="relative z-10">Submit</span>
        <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-15 transition"></div>
      </button>
    </div>
  </div>

  {/* Submitted Challenges */}
  {submittedChallenges.length > 0 && (
    <div className="mt-6 text-gray-300 animate-fade-in">
      <p className="mb-3 font-semibold text-lg">✨ Your Submitted Challenges:</p>

      <ul className="space-y-3">
        {submittedChallenges.map((c, idx) => (
          <li
            key={idx}
            className="p-4 rounded-xl bg-gray-800/40 border border-gray-700 shadow hover:bg-gray-800/60 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  )}
</div>

  );
};

export default SpecialReport;
